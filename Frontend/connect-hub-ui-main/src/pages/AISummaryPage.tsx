import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Clock,
  Users,
  FileText,
  CheckCircle,
  MessageSquare,
  Download,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import Navbar from "@/components/layout/Navbar";

const mockSummary = {
  title: "Weekly Team Standup",
  date: "January 16, 2024",
  duration: "45 minutes",
  participants: ["John Doe", "Sarah Chen", "Mike Johnson", "Emily Davis"],
  summary: `The team discussed progress on Q1 objectives and identified key blockers. Sarah presented the new design system updates, which received positive feedback. Mike raised concerns about API performance, and the team agreed to prioritize optimization efforts next sprint.`,
  keyPoints: [
    "Q1 roadmap is on track with 65% completion",
    "New design system components ready for review",
    "API performance needs optimization - target: 50% latency reduction",
    "Customer feedback integration planned for next sprint",
    "Team capacity concerns addressed with new hiring timeline",
  ],
  actionItems: [
    {
      task: "Review and approve design system PR",
      assignee: "John Doe",
      deadline: "Jan 18",
    },
    {
      task: "Create API performance benchmark report",
      assignee: "Mike Johnson",
      deadline: "Jan 19",
    },
    {
      task: "Schedule customer feedback sessions",
      assignee: "Emily Davis",
      deadline: "Jan 20",
    },
    {
      task: "Update sprint backlog with new priorities",
      assignee: "Sarah Chen",
      deadline: "Jan 17",
    },
  ],
  transcript: [
    { speaker: "John Doe", time: "00:00", text: "Good morning everyone! Let's start with a quick status update." },
    { speaker: "Sarah Chen", time: "02:15", text: "I've completed the design system documentation and the new components are ready for review." },
    { speaker: "Mike Johnson", time: "08:30", text: "We're seeing some performance issues with the API. Response times have increased by 30% this week." },
    { speaker: "Emily Davis", time: "15:45", text: "Customer feedback has been overwhelmingly positive about the new features." },
    { speaker: "John Doe", time: "25:00", text: "Great progress everyone. Let's prioritize the API optimization for next sprint." },
  ],
};

const AISummaryPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            to="/dashboard"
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
            <div className="bg-card rounded-2xl border border-border p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      AI Generated
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-foreground mb-1">
                    {mockSummary.title}
                  </h1>
                  <p className="text-muted-foreground">{mockSummary.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{mockSummary.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>{mockSummary.participants.length} participants</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4" />
                  <span>{mockSummary.transcript.length} messages</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <Tabs defaultValue="summary" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="actions">Action Items</TabsTrigger>
                <TabsTrigger value="transcript">Transcript</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-6">
                {/* Overview */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Meeting Overview
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {mockSummary.summary}
                  </p>
                </div>

                {/* Key Points */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Key Points
                  </h2>
                  <ul className="space-y-3">
                    {mockSummary.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Participants */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Participants
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {mockSummary.participants.map((participant) => (
                      <span
                        key={participant}
                        className="px-3 py-1.5 rounded-full bg-muted text-sm text-foreground"
                      >
                        {participant}
                      </span>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="actions">
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    Action Items ({mockSummary.actionItems.length})
                  </h2>
                  <div className="space-y-4">
                    {mockSummary.actionItems.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 rounded-lg bg-muted/50"
                      >
                        <div className="w-6 h-6 rounded-full border-2 border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-primary/30" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground mb-1">
                            {item.task}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Assigned to: {item.assignee}</span>
                            <span>Due: {item.deadline}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="transcript">
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    Full Transcript
                  </h2>
                  <ScrollArea className="h-[500px] pr-4">
                    <div className="space-y-4">
                      {mockSummary.transcript.map((entry, index) => (
                        <div key={index} className="flex gap-4">
                          <span className="text-xs text-muted-foreground w-12 shrink-0 pt-1">
                            {entry.time}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-primary mb-1">
                              {entry.speaker}
                            </p>
                            <p className="text-muted-foreground">{entry.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AISummaryPage;
