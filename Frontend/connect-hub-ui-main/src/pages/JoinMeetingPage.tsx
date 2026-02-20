import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Video, ArrowLeft, Users, Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/layout/Navbar";

const JoinMeetingPage = () => {
  const navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");
  const [displayName, setDisplayName] = useState("John Doe");
  const [error, setError] = useState("");

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingCode.trim()) {
      setError("Please enter a meeting code");
      return;
    }
    // Navigate to meeting room
    navigate("/meeting-room");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-xl">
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
            className="bg-card rounded-2xl border border-border p-8 shadow-lg"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Join a Meeting
              </h1>
              <p className="text-muted-foreground">
                Enter the meeting code to join
              </p>
            </div>

            <form onSubmit={handleJoin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="code">Meeting Code</Label>
                <div className="relative">
                  <Keyboard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="code"
                    placeholder="e.g., MF-ABC123"
                    className={`pl-10 h-12 text-lg font-mono uppercase ${
                      error ? "border-destructive" : ""
                    }`}
                    value={meetingCode}
                    onChange={(e) => {
                      setMeetingCode(e.target.value.toUpperCase());
                      setError("");
                    }}
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Your Display Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  className="h-12"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>

              {/* Preview */}
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground mb-3">
                  You'll join as:
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                    {displayName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2) || "?"}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {displayName || "Guest"}
                    </p>
                    <p className="text-sm text-muted-foreground">Participant</p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full gradient-primary text-primary-foreground shadow-glow hover:opacity-90 h-12"
                disabled={!meetingCode.trim()}
              >
                <Video className="mr-2 h-5 w-5" />
                Join Meeting
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Don't have a meeting code?
              </p>
              <Link to="/create-meeting">
                <Button variant="outline" className="w-full">
                  Create a New Meeting
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default JoinMeetingPage;
