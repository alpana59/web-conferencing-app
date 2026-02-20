import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  LogOut,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Trash2,
  ArrowLeft,
  Calendar,
  Clock,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mockMeetings = [
  {
    id: "1",
    title: "Weekly Team Standup",
    host: "John Doe",
    date: "Jan 16, 2024",
    time: "10:00 AM",
    duration: "45 min",
    participants: 8,
    status: "completed",
  },
  {
    id: "2",
    title: "Product Design Review",
    host: "Sarah Chen",
    date: "Jan 16, 2024",
    time: "2:00 PM",
    duration: "1 hr",
    participants: 5,
    status: "live",
  },
  {
    id: "3",
    title: "Client Presentation",
    host: "Mike Johnson",
    date: "Jan 17, 2024",
    time: "11:00 AM",
    duration: "-",
    participants: 12,
    status: "upcoming",
  },
  {
    id: "4",
    title: "Sprint Planning",
    host: "John Doe",
    date: "Jan 15, 2024",
    time: "9:00 AM",
    duration: "2 hrs",
    participants: 6,
    status: "completed",
  },
  {
    id: "5",
    title: "All Hands Meeting",
    host: "Emily Davis",
    date: "Jan 14, 2024",
    time: "3:00 PM",
    duration: "1 hr",
    participants: 45,
    status: "completed",
  },
];

const AdminMeetingsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMeetings = mockMeetings.filter(
    (meeting) =>
      meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.host.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "live":
        return "bg-success/10 text-success";
      case "upcoming":
        return "bg-primary/10 text-primary";
      default:
        return "bg-muted text-muted-foreground";
    }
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
                className="text-sm text-background font-medium"
              >
                Meetings
              </Link>
              <Link to="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-background"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-1">
                  Meetings
                </h1>
                <p className="text-muted-foreground">
                  View and manage all meetings
                </p>
              </div>
            </div>

            {/* Search and Filters */}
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

            {/* Meetings Table */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Meeting</TableHead>
                    <TableHead>Host</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Participants</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMeetings.map((meeting) => (
                    <TableRow key={meeting.id}>
                      <TableCell>
                        <p className="font-medium text-foreground">
                          {meeting.title}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p className="text-muted-foreground">{meeting.host}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1 text-sm">
                            <Calendar className="h-3.5 w-3.5" />
                            {meeting.date}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {meeting.time}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{meeting.duration}</TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          {meeting.participants}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusStyles(
                            meeting.status
                          )}`}
                        >
                          {meeting.status === "live" && (
                            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                          )}
                          {meeting.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination info */}
            <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
              <span>Showing {filteredMeetings.length} meetings</span>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminMeetingsPage;
