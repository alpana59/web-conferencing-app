import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Plus,
  Video,
  Calendar,
  Clock,
  Users,
  Search,
  Filter,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/layout/Navbar";
import MeetingCard from "@/components/ui/meeting-card";
import StatCard from "@/components/ui/stat-card";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const mockMeetings = [
  { id: "1", title: "Weekly Team Standup", date: "Today", time: "10:00 AM", participants: 8, status: "live" as const },
  { id: "2", title: "Product Design Review", date: "Today", time: "2:00 PM", participants: 5, status: "upcoming" as const },
  { id: "3", title: "Client Presentation", date: "Tomorrow", time: "11:00 AM", participants: 12, status: "upcoming" as const },
  { id: "4", title: "Sprint Planning", date: "Jan 15", time: "9:00 AM", participants: 6, status: "completed" as const },
  { id: "5", title: "1:1 with Manager", date: "Jan 14", time: "3:00 PM", participants: 2, status: "completed" as const },
];

const HostDashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [generatingSummary, setGeneratingSummary] = useState(false);

  const filteredMeetings = mockMeetings.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const upcomingMeetings = filteredMeetings.filter((m) => m.status === "upcoming" || m.status === "live");
  const completedMeetings = filteredMeetings.filter((m) => m.status === "completed");

  const handleGenerateSummary = () => {
    setGeneratingSummary(true);
    setTimeout(() => {
      setGeneratingSummary(false);
      toast({
        title: "AI Summary Generated",
        description: "Your meeting summary is ready to view, download, or share.",
      });
      navigate("/ai-summary");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">
                Welcome back, {user?.name || "Host"}!
              </h1>
              <p className="text-muted-foreground">
                Host Dashboard — Manage your meetings and generate AI summaries
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                onClick={handleGenerateSummary}
                disabled={generatingSummary}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-primary-foreground shadow-lg hover:opacity-90"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                {generatingSummary ? "Generating..." : "Generate AI Summary"}
              </Button>
              <Link to="/join-meeting">
                <Button variant="outline" size="lg">
                  <Video className="mr-2 h-5 w-5" />
                  Join Meeting
                </Button>
              </Link>
              <Link to="/create-meeting">
                <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
                  <Plus className="mr-2 h-5 w-5" />
                  New Meeting
                </Button>
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Video} label="Total Meetings" value={24} trend={{ value: 12, isPositive: true }} delay={0} />
            <StatCard icon={Calendar} label="This Week" value={8} trend={{ value: 5, isPositive: true }} delay={0.1} />
            <StatCard icon={Clock} label="Hours in Meetings" value="12.5h" delay={0.2} />
            <StatCard icon={Users} label="Participants" value={156} trend={{ value: 23, isPositive: true }} delay={0.3} />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search meetings..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          <Tabs defaultValue="upcoming" className="space-y-6">
            <TabsList>
              <TabsTrigger value="upcoming">Upcoming ({upcomingMeetings.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedMeetings.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {upcomingMeetings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingMeetings.map((meeting) => (
                    <MeetingCard key={meeting.id} {...meeting} onJoin={() => navigate("/meeting-room")} onDelete={() => console.log("Delete", meeting.id)} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No upcoming meetings</h3>
                  <p className="text-muted-foreground mb-4">Create a new meeting to get started</p>
                  <Link to="/create-meeting">
                    <Button className="gradient-primary text-primary-foreground">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Meeting
                    </Button>
                  </Link>
                </div>
              )}
            </TabsContent>

            <TabsContent value="completed">
              {completedMeetings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {completedMeetings.map((meeting) => (
                    <MeetingCard key={meeting.id} {...meeting} onJoin={() => navigate("/ai-summary")} onDelete={() => console.log("Delete", meeting.id)} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No completed meetings</h3>
                  <p className="text-muted-foreground">Your past meetings will appear here</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default HostDashboardPage;
