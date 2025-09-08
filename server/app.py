import os
from datetime import datetime
from typing import Any, Dict, Optional

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Flask app & config
app = Flask(__name__)
app.config.from_object('config.Config')
CORS(app, resources={r"*": {"origins": "*"}})

# Database
db = SQLAlchemy(app)
MIGRATE = Migrate(app, db)


# Models
class Student(db.Model):
    __tablename__ = 'students'
    id = db.Column(db.Integer, primary_key=True)
    firebase_uid = db.Column(db.String(128), unique=True, index=True, nullable=False)
    name = db.Column(db.String(120))
    email = db.Column(db.String(255), unique=True, index=True)
    points = db.Column(db.Integer, default=0, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    actions = db.relationship('Action', backref='student', lazy=True)


class Action(db.Model):
    __tablename__ = 'actions'
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('students.id'), nullable=False)
    type = db.Column(db.String(80), nullable=False)
    points = db.Column(db.Integer, default=0, nullable=False)
    meta = db.Column(db.JSON, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class Reward(db.Model):
    __tablename__ = 'rewards'
    id = db.Column(db.Integer, primary_key=True)
    item = db.Column(db.String(120), nullable=False)
    stock = db.Column(db.Integer, default=0, nullable=False)
    cost_points = db.Column(db.Integer, default=0, nullable=False)


class News(db.Model):
    __tablename__ = 'news'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(300), nullable=False)
    source = db.Column(db.String(120), nullable=True)
    link = db.Column(db.String(500), nullable=True)
    date = db.Column(db.DateTime, default=datetime.utcnow)


# Service stubs
from services.points_engine import calculate_points  # noqa: E402
from services.plant_analyzer import analyze_plant_image  # noqa: E402
from services.news import fetch_news_feed  # noqa: E402


# Utilities

def seed_data() -> None:
    """Seed default rewards and a couple news items if empty."""
    if Reward.query.count() == 0:
        db.session.add_all([
            Reward(item='Seed Packets', stock=100, cost_points=50),
            Reward(item='Reusable Bottle', stock=50, cost_points=150),
            Reward(item='Recycled Notebook', stock=80, cost_points=90),
        ])
        db.session.commit()

    if News.query.count() == 0:
        db.session.add_all([
            News(title='Community Clean-up Drive this Sunday', source='Eco Club', link='https://example.org/cleanup'),
            News(title='Tree Plantation: Tips for Sapling Care', source='Green Times', link='https://example.org/trees'),
        ])
        db.session.commit()


# Routes
@app.get('/health')
def health():
    return jsonify({"status": "ok", "time": datetime.utcnow().isoformat()}), 200


@app.post('/students/sync')
def sync_student():
    data = request.get_json(force=True)
    firebase_uid = data.get('firebase_uid')
    email = data.get('email')
    name = data.get('name')
    if not firebase_uid:
        return jsonify({"error": "firebase_uid is required"}), 400

    student = Student.query.filter_by(firebase_uid=firebase_uid).first()
    if not student:
        student = Student(firebase_uid=firebase_uid, email=email, name=name)
        db.session.add(student)
        db.session.commit()
    else:
        # keep email/name updated if provided
        updated = False
        if email and student.email != email:
            student.email = email
            updated = True
        if name and student.name != name:
            student.name = name
            updated = True
        if updated:
            db.session.commit()

    return jsonify({
        "id": student.id,
        "firebase_uid": student.firebase_uid,
        "email": student.email,
        "name": student.name,
        "points": student.points,
        "created_at": student.created_at.isoformat(),
    }), 200


@app.get('/students/<int:student_id>/summary')
def student_summary(student_id: int):
    student = Student.query.get_or_404(student_id)
    actions = Action.query.filter_by(student_id=student.id).order_by(Action.created_at.desc()).limit(10).all()

    total_co2 = 0.0
    total_o2 = 0.0
    for a in actions:
        meta = a.meta or {}
        total_co2 += float(meta.get('co2_absorption', 0) or 0)
        total_o2 += float(meta.get('o2_release', 0) or 0)

    return jsonify({
        "student": {
            "id": student.id,
            "name": student.name,
            "email": student.email,
            "points": student.points,
        },
        "summary": {
            "actions_count": Action.query.filter_by(student_id=student.id).count(),
            "co2_saved_estimate": total_co2,
            "o2_produced_estimate": total_o2,
        },
        "recent_actions": [
            {
                "id": a.id,
                "type": a.type,
                "points": a.points,
                "created_at": a.created_at.isoformat(),
                "metadata": a.meta or {},
            }
            for a in actions
        ],
    }), 200


@app.post('/actions')
def create_action():
    data = request.get_json(force=True)
    student_id = data.get('student_id')
    action_type = data.get('type')
    metadata: Optional[Dict[str, Any]] = data.get('metadata') or {}

    if not student_id or not action_type:
        return jsonify({"error": "student_id and type are required"}), 400

    student = Student.query.get(student_id)
    if not student:
        return jsonify({"error": "student not found"}), 404

    points = calculate_points(action_type, metadata)
    action = Action(student_id=student.id, type=action_type, points=points, meta=metadata)
    student.points += points

    db.session.add(action)
    db.session.commit()

    return jsonify({
        "action": {
            "id": action.id,
            "student_id": action.student_id,
            "type": action.type,
            "points": action.points,
            "created_at": action.created_at.isoformat(),
            "metadata": action.meta or {},
        },
        "student_points": student.points,
    }), 201


@app.get('/rewards')
def list_rewards():
    rewards = Reward.query.order_by(Reward.cost_points.asc()).all()
    return jsonify([
        {"id": r.id, "item": r.item, "stock": r.stock, "cost_points": r.cost_points}
        for r in rewards
    ]), 200


@app.post('/rewards/redeem')
def redeem_reward():
    data = request.get_json(force=True)
    student_id = data.get('student_id')
    reward_id = data.get('reward_id')

    student = Student.query.get(student_id)
    reward = Reward.query.get(reward_id)
    if not student or not reward:
        return jsonify({"error": "student or reward not found"}), 404

    if reward.stock <= 0:
        return jsonify({"error": "reward out of stock"}), 400

    if student.points < reward.cost_points:
        return jsonify({"error": "insufficient points"}), 400

    student.points -= reward.cost_points
    reward.stock -= 1
    db.session.commit()

    return jsonify({"ok": True, "remaining_points": student.points, "reward": reward.item}), 200


@app.get('/news')
def news_feed():
    # First try DB; if empty, fallback to service stub
    items = News.query.order_by(News.date.desc()).limit(20).all()
    if not items:
        feed = fetch_news_feed()
        for n in feed:
            db.session.add(News(title=n['title'], source=n.get('source'), link=n.get('link')))
        db.session.commit()
        items = News.query.order_by(News.date.desc()).limit(20).all()

    return jsonify([
        {
            "id": n.id,
            "title": n.title,
            "source": n.source,
            "link": n.link,
            "date": n.date.isoformat(),
        }
        for n in items
    ]), 200


@app.post('/plant/analyze')
def plant_analyze():
    # Expect JSON with `image_url` (for MVP). File upload can be added later.
    data = request.get_json(force=True)
    image_url = data.get('image_url')
    if not image_url:
        return jsonify({"error": "image_url is required"}), 400

    result = analyze_plant_image(image_url)

    # Optionally create an action directly when analysis is requested
    student_id = data.get('student_id')
    if student_id:
        meta = {
            "species": result.get('species'),
            "yield": result.get('yield'),
            "co2_absorption": result.get('co2_absorption'),
            "o2_release": result.get('o2_release'),
            "plant_co2_class": result.get('co2_class'),
        }
        pts = calculate_points('plant_recognition', meta)
        action = Action(student_id=student_id, type='plant_recognition', points=pts, meta=meta)
        student = Student.query.get(student_id)
        if student:
            student.points += pts
        db.session.add(action)
        db.session.commit()
        result["awarded_points"] = pts

    return jsonify(result), 200


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        seed_data()
    port = int(os.getenv('PORT', '5000'))
    app.run(host='0.0.0.0', port=port, debug=True)
