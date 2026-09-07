import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Toaster } from "./components/ui/sonner";
import { StudentDashboard } from "./components/student-dashboard";
import { ActionTracker } from "./components/action-tracker";
import { Leaderboard } from "./components/leaderboard";
import { RewardsStore } from "./components/rewards-store";
import { EcoChatbot } from "./components/eco-chatbot";
import { InstitutionDashboard } from "./components/institution-dashboard";
import { Profile } from "./components/profile";
import { 
  Leaf, 
  Plus, 
  Trophy, 
  Gift, 
  Bot, 
  School, 
  QrCode, 
  User,
  Menu,
  X,
  UserCircle
} from "lucide-react";

const mockStudent = {
  name: "Priya Sharma",
  ecoId: "ECO2024-DPS-001",
  totalPoints: 1250,
  currentStreak: 12,
  level: "Eco Champion",
  badges: ["Waste Warrior", "Tree Guardian", "Streak Master", "Eco Champion"]
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userType, setUserType] = useState<"student" | "institution">("student");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentTabs = [
    { id: "dashboard", label: "Dashboard", icon: Leaf },
    { id: "tracker", label: "Track Action", icon: Plus },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "rewards", label: "Rewards", icon: Gift },
    { id: "chatbot", label: "Eco Assistant", icon: Bot },
    { id: "profile", label: "Profile", icon: UserCircle },
  ];

  const tabs = studentTabs;

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-green-800">ECO POINTS</h1>
              <p className="text-xs text-muted-foreground">Eco Points System</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant={userType === "student" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("student")}
              >
                <User className="w-4 h-4 mr-2" />
                Student
              </Button>
              <Button
                variant={userType === "institution" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("institution")}
              >
                <School className="w-4 h-4 mr-2" />
                Institution
              </Button>
            </div>
            
            {userType === "student" && (
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="flex items-center gap-1">
                  <QrCode className="w-3 h-3" />
                  {mockStudent.ecoId}
                </Badge>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  {mockStudent.totalPoints} points
                </Badge>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4 space-y-4">
            <div className="flex gap-2">
              <Button
                variant={userType === "student" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("student")}
                className="flex-1"
              >
                <User className="w-4 h-4 mr-2" />
                Student
              </Button>
              <Button
                variant={userType === "institution" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("institution")}
                className="flex-1"
              >
                <School className="w-4 h-4 mr-2" />
                Institution
              </Button>
            </div>
            
            {userType === "student" && (
              <div className="space-y-2">
                <Badge variant="outline" className="flex items-center gap-1 w-fit">
                  <QrCode className="w-3 h-3" />
                  {mockStudent.ecoId}
                </Badge>
                <Badge className="bg-green-100 text-green-800 border-green-200 w-fit">
                  {mockStudent.totalPoints} points
                </Badge>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 border-r bg-muted/30 min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full justify-start"
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {tab.label}
                </Button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Tabs */}
        <div className="md:hidden w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6 rounded-none h-12">
              {tabs.slice(0, 6).map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id}
                    className="flex flex-col gap-1 text-xs px-1"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        {/* Content Area */}
        <main className="flex-1 min-h-[calc(100vh-73px)] overflow-auto">
          {/* Desktop Content */}
          <div className="hidden md:block">
            {activeTab === "dashboard" && (
              userType === "student" ? (
                <StudentDashboard student={mockStudent} />
              ) : (
                <InstitutionDashboard />
              )
            )}
            {activeTab === "tracker" && <ActionTracker />}
            {activeTab === "leaderboard" && <Leaderboard />}
            {activeTab === "rewards" && <RewardsStore />}
            {activeTab === "chatbot" && <EcoChatbot />}
            {activeTab === "profile" && <Profile userType={userType} student={userType === "student" ? mockStudent : undefined} />}
          </div>

          {/* Mobile Content */}
          <div className="md:hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsContent value="dashboard" className="mt-0">
                {userType === "student" ? (
                  <StudentDashboard student={mockStudent} />
                ) : (
                  <InstitutionDashboard />
                )}
              </TabsContent>
              <TabsContent value="tracker" className="mt-0">
                <ActionTracker />
              </TabsContent>
              <TabsContent value="leaderboard" className="mt-0">
                <Leaderboard />
              </TabsContent>
              <TabsContent value="rewards" className="mt-0">
                <RewardsStore />
              </TabsContent>
              <TabsContent value="chatbot" className="mt-0">
                <EcoChatbot />
              </TabsContent>
              <TabsContent value="profile" className="mt-0">
                <Profile userType={userType} student={userType === "student" ? mockStudent : undefined} />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}