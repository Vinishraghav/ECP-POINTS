import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Users, TreePine, Recycle, Award, TrendingUp, Target, Leaf } from "lucide-react";

const monthlyData = [
  { month: "Jan", wasteSegregated: 450, treesPlanted: 23, co2Reduced: 120 },
  { month: "Feb", wasteSegregated: 520, treesPlanted: 31, co2Reduced: 145 },
  { month: "Mar", wasteSegregated: 680, treesPlanted: 45, co2Reduced: 180 },
  { month: "Apr", wasteSegregated: 720, treesPlanted: 52, co2Reduced: 200 },
  { month: "May", wasteSegregated: 850, treesPlanted: 68, co2Reduced: 250 },
  { month: "Jun", wasteSegregated: 920, treesPlanted: 74, co2Reduced: 280 },
];

const departmentData = [
  { name: "Computer Science", students: 156, points: 15420, avgPoints: 99 },
  { name: "Environmental Science", students: 89, points: 12680, avgPoints: 142 },
  { name: "Business Administration", students: 134, points: 11450, avgPoints: 85 },
  { name: "Engineering", students: 203, points: 18950, avgPoints: 93 },
  { name: "Life Sciences", students: 98, points: 11230, avgPoints: 115 },
];

const wasteBreakdown = [
  { name: "Plastic", value: 35, color: "#ef4444" },
  { name: "Paper", value: 28, color: "#3b82f6" },
  { name: "Organic", value: 22, color: "#22c55e" },
  { name: "Electronic", value: 15, color: "#f59e0b" },
];

const topPerformers = [
  { name: "Priya Sharma", department: "Environmental Science", points: 1850, rank: 1 },
  { name: "Arjun Patel", department: "Computer Science", points: 1720, rank: 2 },
  { name: "Sarah Johnson", department: "Life Sciences", points: 1650, rank: 3 },
  { name: "Maya Singh", department: "Engineering", points: 1540, rank: 4 },
  { name: "Alex Chen", department: "Business Administration", points: 1480, rank: 5 },
];

export function InstitutionDashboard() {
  const totalStudents = 680;
  const activeStudents = 543;
  const totalTreesPlanted = 293;
  const totalWasteSegregated = 4142; // kg
  const totalCO2Reduced = 1175; // kg
  const participationRate = (activeStudents / totalStudents) * 100;

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1>Institution Dashboard</h1>
        <p className="text-muted-foreground">Delhi Public School - Sustainability Metrics & Analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Active Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-700">{activeStudents}</div>
            <p className="text-sm text-muted-foreground">of {totalStudents} total ({participationRate.toFixed(1)}%)</p>
            <Progress value={participationRate} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-green-600" />
              Trees Planted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">{totalTreesPlanted}</div>
            <p className="text-sm text-muted-foreground">This academic year</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-sm text-green-600">+12% vs last year</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Recycle className="w-5 h-5 text-purple-600" />
              Waste Segregated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-700">{totalWasteSegregated}kg</div>
            <p className="text-sm text-muted-foreground">Properly segregated this year</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3 text-purple-600" />
              <span className="text-sm text-purple-600">+18% vs last year</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-orange-600" />
              CO₂ Reduced
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-700">{totalCO2Reduced}kg</div>
            <p className="text-sm text-muted-foreground">Carbon footprint reduction</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3 text-orange-600" />
              <span className="text-sm text-orange-600">+25% vs last year</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="students">Top Students</TabsTrigger>
          <TabsTrigger value="goals">Sustainability Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Trends */}
            <Card className="col-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Sustainability Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="wasteSegregated" stroke="#3b82f6" name="Waste Segregated (kg)" />
                    <Line type="monotone" dataKey="treesPlanted" stroke="#22c55e" name="Trees Planted" />
                    <Line type="monotone" dataKey="co2Reduced" stroke="#f59e0b" name="CO₂ Reduced (kg)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Waste Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Waste Type Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={wasteBreakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {wasteBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Monthly Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Activity Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData.slice(-3)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="wasteSegregated" fill="#3b82f6" name="Waste (kg)" />
                    <Bar dataKey="treesPlanted" fill="#22c55e" name="Trees" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentData.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                        <Award className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{dept.name}</p>
                        <p className="text-sm text-muted-foreground">{dept.students} students</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{dept.points.toLocaleString()} pts</p>
                      <p className="text-sm text-muted-foreground">Avg: {dept.avgPoints} pts/student</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((student) => (
                  <div key={student.rank} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Badge variant={student.rank <= 3 ? "default" : "secondary"}>
                          #{student.rank}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{student.points.toLocaleString()} pts</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Annual Goals Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Trees Planted</span>
                    <span>{totalTreesPlanted}/500</span>
                  </div>
                  <Progress value={(totalTreesPlanted / 500) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Waste Segregated</span>
                    <span>{totalWasteSegregated}/6000 kg</span>
                  </div>
                  <Progress value={(totalWasteSegregated / 6000) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Student Participation</span>
                    <span>{participationRate.toFixed(1)}/80%</span>
                  </div>
                  <Progress value={participationRate / 80 * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>CO₂ Reduction</span>
                    <span>{totalCO2Reduced}/2000 kg</span>
                  </div>
                  <Progress value={(totalCO2Reduced / 2000) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sustainability Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { milestone: "Zero Waste Campus", status: "In Progress", progress: 65 },
                    { milestone: "Carbon Neutral School", status: "In Progress", progress: 45 },
                    { milestone: "100% Participation", status: "In Progress", progress: 80 },
                    { milestone: "Green Campus Certification", status: "Planned", progress: 25 },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{item.milestone}</span>
                        <Badge variant={item.status === "Completed" ? "default" : "secondary"}>
                          {item.status}
                        </Badge>
                      </div>
                      <Progress value={item.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}