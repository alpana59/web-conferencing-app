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
  FileText,
  Eye,
  Sparkles,
  AlertCircle,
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
  { id: "1", title: "Weekly Team Standup", date: "Today", time: "10:00 AM", participants: 8, status: "live" as const, userParticipated: true, hasEnded: false, hasSummary: false },
  { id: "2", title: "Product Design Review", date: "Today", time: "2:00 PM", participants: 5, status: "upcoming" as const, userParticipated: false, hasEnded: false, hasSummary: false },
  { id: "3", title: "Client Presentation", date: "Tomorrow", time: "11:00 AM", participants: 12, status: "upcoming" as const, userParticipated: false, hasEnded: false, hasSummary: false },
  { id: "4", title: "Sprint Planning", date: "Jan 15", time: "9:00 AM", participants: 6, status: "completed" as const, userParticipated: true, hasEnded: true, hasSummary: true },
  { id: "5", title: "1:1 with Manager", date: "Jan 14", time: "3:00 PM", participants: 2, status: "completed" as const, userParticipated: true, hasEnded: true, hasSummary: false },
];

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [generatingSummary, setGeneratingSummary] = useState<string | null>(null);

  const handleSummaryAction = (meetingId: string, action: "generate" | "view") => {
    const meeting = mockMeetings.find((m) => m.id === meetingId);
    if (!meeting?.userParticipated || !meeting?.hasEnded) {
      toast({
        title: "Access Restricted",
        description: "Please create or join a meeting first to access AI Summary features.",
        variant: "destructive",
      });
      return;
    }
    if (action === "generate") {
      handleGenerateSummary(meetingId);
    } else {
      navigate("/ai-summary");
    }
  };

  const filteredMeetings = mockMeetings.filter((meeting) =>
    meeting.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const upcomingMeetings = filteredMeetings.filter(
    (m) => m.status === "upcoming" || m.status === "live"
  );
  const completedMeetings = filteredMeetings.filter(
    (m) => m.status === "completed"
  );

  const handleGenerateSummary = (meetingId: string) => {
    setGeneratingSummary(meetingId);
    setTimeout(() => {
      setGeneratingSummary(null);
      navigate("/ai-summary");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">
                Welcome back, {user?.name || "User"}!
              </h1>
              <p className="text-muted-foreground">
                Manage your meetings and connect with your team
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Link to="/join-meeting">
                <Button variant="outline" size="lg">
                  <Video className="mr-2 h-5 w-5" />
                  Join Meeting
                </Button>
              </Link>
              <Link to="/create-meeting">
                <Button
                  size="lg"
                  className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Create Meeting
                </Button>
              </Link>
              <Button
                size="lg"
                disabled={!mockMeetings.some((m) => m.userParticipated && m.hasEnded)}
                onClick={() => handleSummaryAction(mockMeetings.find((m) => m.userParticipated && m.hasEnded)?.id || "", "generate")}
                className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="h-5 w-5" />
                {generatingSummary ? "Generating..." : "Generate AI Summary"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                disabled={!mockMeetings.some((m) => m.userParticipated && m.hasSummary)}
                onClick={() => handleSummaryAction(mockMeetings.find((m) => m.userParticipated && m.hasSummary)?.id || "", "view")}
                className="gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Eye className="h-5 w-5" />
                View AI Summary
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Video} label="Total Meetings" value={24} trend={{ value: 12, isPositive: true }} delay={0} />
            <StatCard icon={Calendar} label="This Week" value={8} trend={{ value: 5, isPositive: true }} delay={0.1} />
            <StatCard icon={Clock} label="Hours in Meetings" value="12.5h" delay={0.2} />
            <StatCard icon={FileText} label="AI Summaries" value={5} delay={0.3} />
          </div>

          {/* Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search meetings..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          {/* Meetings Tabs */}
          <Tabs defaultValue="upcoming" className="space-y-6">
            <TabsList>
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingMeetings.length})
              </TabsTrigger>
              <TabsTrigger value="completed">
                Completed ({completedMeetings.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {upcomingMeetings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingMeetings.map((meeting) => (
                    <MeetingCard
                      key={meeting.id}
                      {...meeting}
                      onJoin={() => navigate("/meeting-room")}
                      onDelete={() => console.log("Delete", meeting.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    No upcoming meetings
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Create a new meeting to get started
                  </p>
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
                    <motion.div
                      key={meeting.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-card rounded-xl border border-border p-5 hover:shadow-lg transition-shadow"
                    >
                      <div className="mb-3">
                        <h3 className="font-semibold text-foreground">{meeting.title}</h3>
                        <p className="text-sm text-muted-foreground">{meeting.date} · {meeting.time}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Users className="h-4 w-4" />
                        <span>{meeting.participants} participants</span>
                        <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium ml-auto">
                          Completed
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSummaryAction(meeting.id, "generate")}
                          disabled={generatingSummary === meeting.id || !meeting.userParticipated || !meeting.hasEnded}
                          className="flex-1 gradient-primary text-primary-foreground hover:opacity-90 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          size="sm"
                        >
                          <Sparkles className="h-4 w-4" />
                          {generatingSummary === meeting.id ? "Generating..." : "Generate AI Summary"}
                        </Button>
                        <Button
                          onClick={() => handleSummaryAction(meeting.id, "view")}
                          disabled={!meeting.hasSummary || !meeting.userParticipated}
                          variant="outline"
                          size="sm"
                          className="gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Eye className="h-4 w-4" />
                          View Summary
                        </Button>
                      </div>
                      {(!meeting.userParticipated || !meeting.hasEnded) && (
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
                          <AlertCircle className="h-3 w-3" />
                          Join or host this meeting to unlock AI Summary features.
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    No completed meetings
                  </h3>
                  <p className="text-muted-foreground">
                    Your past meetings will appear here
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
