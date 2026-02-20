import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Video,
  TrendingUp,
  Clock,
  Shield,
  LogOut,
  BarChart3,
  FileText,
  Eye,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/ui/stat-card";
import { useAuth } from "@/contexts/AuthContext";

const mockSummaries = [
  { id: "1", meetingTitle: "Weekly Team Standup", host: "Sarah Chen", date: "Jan 16, 2024", participants: 8 },
  { id: "2", meetingTitle: "Sprint Planning", host: "John Doe", date: "Jan 15, 2024", participants: 6 },
  { id: "3", meetingTitle: "Product Design Review", host: "Mike Johnson", date: "Jan 14, 2024", participants: 5 },
  { id: "4", meetingTitle: "Client Presentation", host: "Emily Davis", date: "Jan 13, 2024", participants: 12 },
  { id: "5", meetingTitle: "All Hands Meeting", host: "Sarah Chen", date: "Jan 12, 2024", participants: 30 },
];

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary">
                <Shield className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">MeetFlow Admin</span>
            </div>
            <div className="flex items-center gap-6">
              <Link
                to="/admin/users"
                className="text-sm text-muted-foreground hover:text-background transition-colors"
              >
                Users
              </Link>
              <Link
                to="/admin/meetings"
                className="text-sm text-muted-foreground hover:text-background transition-colors"
              >
                Meetings
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-background"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-1">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Monitor and manage your MeetFlow platform
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={Users}
              label="Total Users"
              value="1,234"
              trend={{ value: 12, isPositive: true }}
              delay={0}
            />
            <StatCard
              icon={Video}
              label="Total Meetings"
              value="5,678"
              trend={{ value: 8, isPositive: true }}
              delay={0.1}
            />
            <StatCard
              icon={Clock}
              label="Avg. Meeting Duration"
              value="42 min"
              delay={0.2}
            />
            <StatCard
              icon={TrendingUp}
              label="Active Today"
              value="156"
              trend={{ value: 23, isPositive: true }}
              delay={0.3}
            />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Manage Users</h3>
                  <p className="text-sm text-muted-foreground">
                    View and manage all users
                  </p>
                </div>
              </div>
              <Link to="/admin/users">
                <Button className="w-full gradient-primary text-primary-foreground">
                  View All Users
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Video className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Manage Meetings
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    View all meetings
                  </p>
                </div>
              </div>
              <Link to="/admin/meetings">
                <Button className="w-full" variant="outline">
                  View All Meetings
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* View All AI Summaries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card rounded-xl border border-border p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                All AI Summaries
              </h2>
              <span className="text-sm text-muted-foreground">{mockSummaries.length} summaries</span>
            </div>

            <div className="space-y-3">
              {mockSummaries.map((summary) => (
                <div
                  key={summary.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{summary.meetingTitle}</p>
                      <p className="text-sm text-muted-foreground">
                        Host: {summary.host} · {summary.date} · {summary.participants} participants
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/ai-summary")}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Recent Activity
              </h2>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {[
                { action: "New user registered", user: "john.doe@example.com", time: "5 min ago" },
                { action: "AI Summary generated", user: "Weekly Standup", time: "10 min ago" },
                { action: "Meeting completed", user: "Sprint Planning", time: "15 min ago" },
                { action: "User upgraded plan", user: "sarah.chen@example.com", time: "1 hour ago" },
                { action: "New meeting created", user: "Product Review", time: "2 hours ago" },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.user}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
