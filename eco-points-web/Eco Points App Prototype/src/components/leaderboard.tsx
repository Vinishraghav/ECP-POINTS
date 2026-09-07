import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Trophy, Medal, Award, Crown, Zap, Users } from "lucide-react";

const weeklyLeaders = [
  { rank: 1, name: "Priya Sharma", points: 450, streak: 12, school: "Delhi Public School", avatar: "PS" },
  { rank: 2, name: "Arjun Patel", points: 420, streak: 8, school: "St. Mary's College", avatar: "AP" },
  { rank: 3, name: "Sarah Johnson", points: 380, streak: 15, school: "International School", avatar: "SJ" },
  { rank: 4, name: "Rahul Kumar", points: 365, streak: 6, school: "Delhi Public School", avatar: "RK" },
  { rank: 5, name: "Maya Singh", points: 340, streak: 9, school: "Modern School", avatar: "MS" },
  { rank: 6, name: "Alex Chen", points: 325, streak: 11, school: "International School", avatar: "AC" },
  { rank: 7, name: "Ananya Gupta", points: 310, streak: 7, school: "St. Mary's College", avatar: "AG" },
  { rank: 8, name: "Vikram Joshi", points: 295, streak: 5, school: "Modern School", avatar: "VJ" },
];

const monthlyLeaders = [
  { rank: 1, name: "Arjun Patel", points: 1850, streak: 25, school: "St. Mary's College", avatar: "AP" },
  { rank: 2, name: "Priya Sharma", points: 1720, streak: 22, school: "Delhi Public School", avatar: "PS" },
  { rank: 3, name: "Sarah Johnson", points: 1650, streak: 28, school: "International School", avatar: "SJ" },
  { rank: 4, name: "Maya Singh", points: 1540, streak: 19, school: "Modern School", avatar: "MS" },
  { rank: 5, name: "Alex Chen", points: 1480, streak: 21, school: "International School", avatar: "AC" },
  { rank: 6, name: "Rahul Kumar", points: 1420, streak: 16, school: "Delhi Public School", avatar: "RK" },
  { rank: 7, name: "Ananya Gupta", points: 1380, streak: 18, school: "St. Mary's College", avatar: "AG" },
  { rank: 8, name: "Vikram Joshi", points: 1340, streak: 14, school: "Modern School", avatar: "VJ" },
];

const schoolLeaders = [
  { rank: 1, name: "International School", totalPoints: 15420, students: 156, avgPoints: 99 },
  { rank: 2, name: "Delhi Public School", totalPoints: 14680, students: 142, avgPoints: 103 },
  { rank: 3, name: "St. Mary's College", totalPoints: 13890, students: 128, avgPoints: 108 },
  { rank: 4, name: "Modern School", totalPoints: 12450, students: 134, avgPoints: 93 },
  { rank: 5, name: "Green Valley School", totalPoints: 11230, students: 98, avgPoints: 115 },
];

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Crown className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 flex items-center justify-center text-muted-foreground">#{rank}</span>;
  }
}

function LeaderboardEntry({ leader, isCurrentUser = false }: { leader: any, isCurrentUser?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border ${isCurrentUser ? 'bg-blue-50 border-blue-200' : 'bg-card'}`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {getRankIcon(leader.rank)}
          <span className="font-medium">#{leader.rank}</span>
        </div>
        <Avatar className="w-10 h-10">
          <AvatarFallback className={`${leader.rank <= 3 ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : 'bg-muted'}`}>
            {leader.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className={`font-medium ${isCurrentUser ? 'text-blue-700' : ''}`}>
            {leader.name}
            {isCurrentUser && <Badge variant="secondary" className="ml-2 text-xs">You</Badge>}
          </p>
          <p className="text-sm text-muted-foreground">{leader.school}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-green-600">{leader.points.toLocaleString()} pts</p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Zap className="w-3 h-3" />
          {leader.streak} day streak
        </div>
      </div>
    </div>
  );
}

function SchoolLeaderboardEntry({ school }: { school: any }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg border bg-card">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {getRankIcon(school.rank)}
          <span className="font-medium">#{school.rank}</span>
        </div>
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
          <Users className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <p className="font-medium">{school.name}</p>
          <p className="text-sm text-muted-foreground">{school.students} active students</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-green-600">{school.totalPoints.toLocaleString()} pts</p>
        <p className="text-sm text-muted-foreground">
          Avg: {school.avgPoints} pts/student
        </p>
      </div>
    </div>
  );
}

export function Leaderboard() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1>Leaderboard</h1>
        <p className="text-muted-foreground">See how you rank among eco warriors</p>
      </div>

      <Tabs defaultValue="weekly" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="schools">Schools</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Top Eco Warriors This Week
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {weeklyLeaders.map((leader, index) => (
                <LeaderboardEntry 
                  key={leader.rank} 
                  leader={leader} 
                  isCurrentUser={leader.name === "Priya Sharma"} 
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Top Eco Warriors This Month
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {monthlyLeaders.map((leader, index) => (
                <LeaderboardEntry 
                  key={leader.rank} 
                  leader={leader} 
                  isCurrentUser={leader.name === "Priya Sharma"} 
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schools" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Top Eco Schools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {schoolLeaders.map((school, index) => (
                <SchoolLeaderboardEntry key={school.rank} school={school} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Your Rank Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-blue-900">Your Current Rank</h3>
              <p className="text-sm text-blue-700">Weekly ranking</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-800">#1</div>
              <p className="text-sm text-blue-600">450 points</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}