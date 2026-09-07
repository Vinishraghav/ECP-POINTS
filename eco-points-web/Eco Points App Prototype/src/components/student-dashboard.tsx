import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Trophy, Leaf, Recycle, Calendar, Zap, Star } from "lucide-react";

interface StudentDashboardProps {
  student: {
    name: string;
    ecoId: string;
    totalPoints: number;
    currentStreak: number;
    level: string;
    badges: string[];
  };
}

export function StudentDashboard({ student }: StudentDashboardProps) {
  const progressToNextLevel = (student.totalPoints % 1000) / 10;
  
  return (
    <div className="space-y-6 p-6">
      {/* Header with Student Info */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Welcome back, {student.name}!</h1>
          <p className="text-muted-foreground">Eco ID: {student.ecoId}</p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          <Trophy className="w-4 h-4 mr-2" />
          {student.level}
        </Badge>
      </div>

      {/* Points and Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Total Eco Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">{student.totalPoints}</div>
            <p className="text-sm text-muted-foreground mt-1">
              +{Math.floor(Math.random() * 50) + 10} points today
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Current Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-700">{student.currentStreak}</div>
            <p className="text-sm text-muted-foreground mt-1">days in a row</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              Level Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Progress value={progressToNextLevel} className="h-2" />
              <p className="text-sm text-muted-foreground">
                {Math.floor(progressToNextLevel)}% to next level
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Eco Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: "Dry Waste Segregation", points: 45, time: "2 hours ago", multiplier: "1.5x" },
              { action: "Tree Plantation Verified", points: 100, time: "Yesterday", multiplier: "2x" },
              { action: "Plastic Bottle Recycling", points: 30, time: "2 days ago", multiplier: "1x" },
              { action: "Organic Waste Composting", points: 25, time: "3 days ago", multiplier: "1x" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Recycle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{activity.multiplier}</Badge>
                    <span className="font-bold text-green-600">+{activity.points}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Your Eco Badges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Waste Warrior", icon: "🗂️", earned: true },
              { name: "Tree Guardian", icon: "🌳", earned: true },
              { name: "Streak Master", icon: "🔥", earned: student.currentStreak >= 7 },
              { name: "Eco Champion", icon: "🏆", earned: student.totalPoints >= 1000 },
              { name: "Green Influencer", icon: "💚", earned: false },
              { name: "Planet Protector", icon: "🌍", earned: false },
            ].map((badge, index) => (
              <div key={index} className={`p-4 rounded-lg text-center border ${badge.earned ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 opacity-50'}`}>
                <div className="text-2xl mb-2">{badge.icon}</div>
                <p className="text-sm font-medium">{badge.name}</p>
                {badge.earned && <Star className="w-4 h-4 text-yellow-500 mx-auto mt-1" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}