import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { 
  User, 
  QrCode, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Award, 
  Settings, 
  Shield, 
  Camera,
  Edit3,
  CheckCircle,
  School,
  Users,
  Building
} from "lucide-react";

interface ProfileProps {
  userType: "student" | "institution";
  student?: {
    name: string;
    ecoId: string;
    totalPoints: number;
    currentStreak: number;
    level: string;
    badges: string[];
  };
}

export function Profile({ userType, student }: ProfileProps) {
  const studentProfile = {
    name: student?.name || "Priya Sharma",
    ecoId: student?.ecoId || "ECO2024-DPS-001",
    email: "priya.sharma@dpsschool.edu.in",
    phone: "+91 98765 43210",
    class: "12th Grade - Science",
    rollNumber: "12-A-025",
    dateOfBirth: "15th March 2006",
    address: "123 Green Valley, New Delhi, 110001",
    joinedDate: "August 2023",
    guardian: "Mr. Rajesh Sharma",
    guardianPhone: "+91 98765 43211",
    level: student?.level || "Eco Champion",
    totalPoints: student?.totalPoints || 1250,
    badges: student?.badges || ["Waste Warrior", "Tree Guardian", "Streak Master"],
    achievements: [
      { title: "First Tree Planted", date: "Sep 2023", points: 100 },
      { title: "100 Waste Segregations", date: "Nov 2023", points: 150 },
      { title: "30-Day Streak", date: "Dec 2023", points: 200 },
      { title: "Eco Champion Level", date: "Jan 2024", points: 300 }
    ]
  };

  const institutionProfile = {
    name: "Delhi Public School",
    code: "DPS-DEL-001",
    email: "admin@dpsdelhi.edu.in",
    phone: "+91 11 2611 2222",
    address: "Mathura Road, New Delhi, 110076",
    established: "1949",
    type: "Private School",
    board: "CBSE",
    principal: "Dr. Aditi Mishra",
    totalStudents: 680,
    activeStudents: 543,
    departments: 8,
    sustainability: {
      certification: "Green School Certified",
      rating: "4.5/5",
      co2Reduction: "1175 kg",
      wasteManaged: "4142 kg"
    }
  };

  if (userType === "student") {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1>Student Profile</h1>
            <p className="text-muted-foreground">Manage your eco profile and settings</p>
          </div>
          <Button variant="outline" size="sm">
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="eco-details">Eco Details</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <Card className="lg:col-span-1">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <Avatar className="w-24 h-24">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white text-2xl">
                          {studentProfile.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8">
                        <Camera className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle>{studentProfile.name}</CardTitle>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    {studentProfile.level}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-mono">{studentProfile.ecoId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{studentProfile.totalPoints} Eco Points</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Joined {studentProfile.joinedDate}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={studentProfile.name} readOnly />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="class">Class</Label>
                      <Input id="class" value={studentProfile.class} readOnly />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="roll">Roll Number</Label>
                      <Input id="roll" value={studentProfile.rollNumber} readOnly />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input id="dob" value={studentProfile.dateOfBirth} readOnly />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" value={studentProfile.email} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" value={studentProfile.phone} />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h4>Guardian Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="guardian">Guardian Name</Label>
                        <Input id="guardian" value={studentProfile.guardian} readOnly />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guardian-phone">Guardian Phone</Label>
                        <Input id="guardian-phone" value={studentProfile.guardianPhone} readOnly />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" value={studentProfile.address} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="eco-details" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-green-600" />
                    Digital Eco ID
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <QrCode className="w-16 h-16 text-green-600" />
                    </div>
                    <p className="font-mono text-lg font-medium">{studentProfile.ecoId}</p>
                    <p className="text-sm text-muted-foreground">Scan this QR code to verify actions</p>
                  </div>
                  <Button className="w-full" variant="outline">
                    Download QR Code
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Eco Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-700">{studentProfile.totalPoints}</div>
                      <p className="text-sm text-blue-600">Total Points</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-green-50 border border-green-200">
                      <div className="text-2xl font-bold text-green-700">{student?.currentStreak || 12}</div>
                      <p className="text-sm text-green-600">Day Streak</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="mb-3">Earned Badges</h4>
                    <div className="flex flex-wrap gap-2">
                      {studentProfile.badges.map((badge, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Achievement History</CardTitle>
                <p className="text-muted-foreground">Your journey towards sustainability</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentProfile.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.date}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        +{achievement.points} pts
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Point Notifications</p>
                      <p className="text-sm text-muted-foreground">Get notified when you earn points</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Streak Reminders</p>
                      <p className="text-sm text-muted-foreground">Daily reminders to maintain your streak</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Leaderboard Updates</p>
                      <p className="text-sm text-muted-foreground">Weekly leaderboard position updates</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Privacy Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Public Profile</p>
                      <p className="text-sm text-muted-foreground">Show your profile in leaderboards</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Activity Sharing</p>
                      <p className="text-sm text-muted-foreground">Share your eco activities with classmates</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <Button variant="destructive" className="w-full">
                    Delete Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  // Institution Profile
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Institution Profile</h1>
          <p className="text-muted-foreground">Manage institution settings and information</p>
        </div>
        <Button variant="outline" size="sm">
          <Edit3 className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <Tabs defaultValue="information" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="information">Institution Info</TabsTrigger>
          <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
          <TabsTrigger value="management">Management</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="information" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <School className="w-12 h-12 text-white" />
                    </div>
                    <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8">
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle>{institutionProfile.name}</CardTitle>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                  {institutionProfile.type}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-mono">{institutionProfile.code}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{institutionProfile.totalStudents} Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">{institutionProfile.sustainability.certification}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Institution Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="inst-name">Institution Name</Label>
                    <Input id="inst-name" value={institutionProfile.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-code">Institution Code</Label>
                    <Input id="inst-code" value={institutionProfile.code} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-type">Type</Label>
                    <Input id="inst-type" value={institutionProfile.type} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-board">Board/Affiliation</Label>
                    <Input id="inst-board" value={institutionProfile.board} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-email">Email</Label>
                    <Input id="inst-email" value={institutionProfile.email} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-phone">Phone</Label>
                    <Input id="inst-phone" value={institutionProfile.phone} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="established">Established</Label>
                    <Input id="established" value={institutionProfile.established} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="principal">Principal</Label>
                    <Input id="principal" value={institutionProfile.principal} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="inst-address">Address</Label>
                  <Input id="inst-address" value={institutionProfile.address} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sustainability" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sustainability Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-green-50 border border-green-200">
                    <div className="text-2xl font-bold text-green-700">{institutionProfile.sustainability.co2Reduction}</div>
                    <p className="text-sm text-green-600">CO₂ Reduced</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="text-2xl font-bold text-blue-700">{institutionProfile.sustainability.wasteManaged}</div>
                    <p className="text-sm text-blue-600">Waste Managed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Certifications & Awards</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="font-medium">{institutionProfile.sustainability.certification}</p>
                    <p className="text-sm text-muted-foreground">Rating: {institutionProfile.sustainability.rating}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="management" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="text-3xl font-bold text-blue-700">{institutionProfile.totalStudents}</div>
                  <p className="text-sm text-blue-600">Total Students</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="text-3xl font-bold text-green-700">{institutionProfile.activeStudents}</div>
                  <p className="text-sm text-green-600">Active Students</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="text-3xl font-bold text-purple-700">{institutionProfile.departments}</div>
                  <p className="text-sm text-purple-600">Departments</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-approve Actions</p>
                    <p className="text-sm text-muted-foreground">Automatically approve student eco actions</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Public Dashboard</p>
                    <p className="text-sm text-muted-foreground">Make sustainability metrics public</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Reports</p>
                    <p className="text-sm text-muted-foreground">Receive weekly sustainability reports</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Shield className="w-4 h-4 mr-2" />
                  Change Admin Password
                </Button>
                <Button className="w-full" variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Admin Users
                </Button>
                <Separator />
                <Button variant="destructive" className="w-full">
                  Deactivate Institution Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}