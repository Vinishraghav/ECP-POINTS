# 🌱 EcoPoints – Smart Sustainability Rewards Platform

> Empowering students to build a greener future through eco-friendly actions, gamification, AI-powered verification, and reward-based engagement.

![License](https://img.shields.io/badge/License-MIT-green)
![React Native](https://img.shields.io/badge/React%20Native-Expo-blue)
![Flask](https://img.shields.io/badge/Backend-Flask-black)
![Firebase](https://img.shields.io/badge/Auth-Firebase-orange)
![Python](https://img.shields.io/badge/Python-3.10+-yellow)

---

## 📖 Overview

EcoPoints is a full-stack sustainability platform designed to encourage environmental responsibility among students and communities.

Users earn EcoPoints by performing eco-friendly activities such as:

- ♻️ Waste Segregation
- 🌳 Tree Plantation
- 🧹 Community Clean-Up
- 📸 Environmental Activity Verification
- 🎯 Sustainability Challenges

Points can be redeemed for rewards, certificates, eco-products, and institutional recognition.

---

## 🚀 Features

### 🔐 Authentication & User Management

- Firebase Authentication
- Secure Login & Registration
- Session Management
- User Profiles
- Role-Based Access Control

### ♻️ Eco Activity Tracking

Users can:

- Record sustainability activities
- Upload plantation evidence
- Track environmental contributions
- Monitor earned EcoPoints

### 🏆 EcoPoints Reward Engine

- Automated Point Calculation
- Reward Redemption System
- Transaction History
- User Rankings
- Duplicate Submission Prevention

### 🎁 Rewards Marketplace

Redeem EcoPoints for:

- Eco-Friendly Products
- Digital Certificates
- Discount Vouchers
- Sustainability Badges
- Campus Rewards

### 🤖 AI Plant Verification (Upcoming)

- Plant Detection
- Image Validation
- Plant Health Assessment
- Sustainability Scoring

### 📰 Eco News Feed

- Environmental News
- Sustainability Updates
- Campus Activities
- Climate Awareness Content

### 🎮 Gamification

- Achievement Badges
- Daily Missions
- Weekly Challenges
- Leaderboards
- Streak Tracking

---

## 🏗️ System Architecture

```text
┌─────────────────────┐
│    React Native     │
│      Expo App       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│     Flask APIs      │
│  Business Logic     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ SQLite / PostgreSQL │
│      Database       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Firebase Auth       │
└─────────────────────┘
```

## 📂 Project Structure

```text
EcoPoints/
│
├── mobile/
│   ├── assets/
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── navigation/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── App.js
│   └── app.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── migrations/
│   ├── app.py
│   └── requirements.txt
│
└── README.md
```

---

## 🛠️ Tech Stack

### Frontend

- React Native
- Expo
- React Navigation
- Firebase Authentication
- Axios

### Backend

- Python
- Flask
- SQLAlchemy
- Flask-Migrate
- REST APIs

### Database

- SQLite (Development)
- PostgreSQL (Production)

### Services

- Firebase Authentication
- Cloud Storage
- AI Integration (Planned)

---

## ⚡ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ecopoints.git
cd ecopoints
```

## 📱 Mobile Setup

Navigate to mobile folder:

```bash
cd mobile
```

Install dependencies:

```bash
npm install
```

Configure Firebase:

```bash
src/services/firebase.ts
```

Start Expo:

```bash
npm start
```

Scan the QR code using Expo Go.

---

## 🖥️ Backend Setup

Navigate to server folder:

```bash
cd server
```

Create virtual environment:

```bash
python -m venv .venv
```

Activate environment:

### Windows

```bash
.venv\Scripts\activate
```

### macOS/Linux

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create environment file:

```bash
cp .env.example .env
```

Run database migrations:

```bash
flask db init
flask db migrate -m "Initial Migration"
flask db upgrade
```

Start Flask server:

```bash
python app.py
```

Server URL:

```text
http://127.0.0.1:5000
```

---

## 🔌 API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### EcoPoints

```http
GET /api/points
POST /api/points/add
```

### Rewards

```http
GET /api/rewards
POST /api/rewards/redeem
```

### News

```http
GET /api/news
```

### AI Plant Analysis

```http
POST /api/plant/analyze
```

---

## 🌍 Impact

EcoPoints helps educational institutions and communities:

- Promote Sustainable Habits
- Encourage Environmental Awareness
- Increase Student Participation
- Track Green Initiatives
- Reward Eco-Friendly Behavior

---

## 📈 Future Roadmap

- [ ] AI-Powered Plant Disease Detection
- [ ] QR-Based Digital Student ID
- [ ] Institution Dashboard
- [ ] Push Notifications
- [ ] Carbon Footprint Calculator
- [ ] Multi-Campus Support
- [ ] Admin Web Portal
- [ ] Cloud Deployment
- [ ] Smart Bin Integration

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push your branch
5. Create a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Developer

**Vinishraghav**

B.E Artificial Intelligence & Machine Learning  
Sri Eshwar College of Engineering

### 🌱 Vision

> "Small eco-friendly actions today create a sustainable tomorrow."

If you found this project useful, don't forget to ⭐ the repository.
