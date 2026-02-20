import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Video,
  Calendar,
  Clock,
  Users,
  Search,
  Filter,
  FileText,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/layout/Navbar";
import StatCard from "@/components/ui/stat-card";
import { useAuth } from "@/contexts/AuthContext";

const UserDashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  // Simulates the last meeting the user attended and whether it has ended
  const [lastAttendedMeeting] = useState({
    id: "current-1",
    title: "Weekly Team Standup",
    date: "Today",
    time: "10:00 AM",
    participants: 8,
    hasEnded: true,
  });

  // Upcoming meetings the user is invited to
  const upcomingMeetings = [
    { id: "2", title: "Product Design Review", date: "Today", time: "2:00 PM", participants: 5, status: "upcoming" as const },
    { id: "3", title: "Client Presentation", date: "Tomorrow", time: "11:00 AM", participants: 12, status: "upcoming" as const },
  ].filter((m) => m.title.toLowerCase().includes(searchQuery.toLowerCase()));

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
                Welcome, {user?.name || "User"}!
              </h1>
              <p className="text-muted-foreground">
                User Dashboard — Join meetings and view AI summaries
              </p>
            </div>
            <Link to="/join-meeting">
              <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
                <Video className="mr-2 h-5 w-5" />
                Join Meeting
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Video} label="Meetings Attended" value={18} trend={{ value: 8, isPositive: true }} delay={0} />
            <StatCard icon={Calendar} label="This Week" value={4} delay={0.1} />
            <StatCard icon={Clock} label="Hours in Meetings" value="8.5h" delay={0.2} />
            <StatCard icon={FileText} label="Summaries Available" value={1} delay={0.3} />
          </div>

          {/* View AI Summary for last attended meeting — only shown after it ended */}
          {lastAttendedMeeting.hasEnded && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-5 rounded-xl bg-card border border-border"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">
                    Your Last Meeting
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {lastAttendedMeeting.title} · {lastAttendedMeeting.date} · {lastAttendedMeeting.time}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Users className="h-4 w-4" />
                    <span>{lastAttendedMeeting.participants} participants</span>
                    <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium ml-2">
                      Ended
                    </span>
                  </div>
                </div>
                <Button
                  onClick={() => navigate("/ai-summary")}
                  size="lg"
                  className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90 gap-2"
                >
                  <Eye className="h-5 w-5" />
                  View AI Summary
                </Button>
              </div>
            </motion.div>
          )}

          {/* Upcoming meetings */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 mb-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search upcoming meetings..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </div>

            <h2 className="text-xl font-semibold text-foreground">
              Upcoming Meetings ({upcomingMeetings.length})
            </h2>

            {upcomingMeetings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingMeetings.map((meeting) => (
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
                    </div>
                    <Button
                      onClick={() => navigate("/meeting-room")}
                      className="w-full gradient-primary text-primary-foreground hover:opacity-90"
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Join Meeting
                    </Button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No upcoming meetings</h3>
                <p className="text-muted-foreground">You'll see meetings here when you're invited</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboardPage;
