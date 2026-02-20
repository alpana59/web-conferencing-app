import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Video,
  ArrowLeft,
  Clock,
  Users,
  Calendar,
  Shield,
  Copy,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Navbar from "@/components/layout/Navbar";

const CreateMeetingPage = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [isCreated, setIsCreated] = useState(false);
  const [meetingCode] = useState("MF-" + Math.random().toString(36).substring(2, 8).toUpperCase());
  const [copied, setCopied] = useState(false);
  const [settings, setSettings] = useState({
    waitingRoom: true,
    muteOnJoin: true,
    allowRecording: false,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      setIsCreated(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(meetingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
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
            {!isCreated ? (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Video className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">
                    Create a New Meeting
                  </h1>
                  <p className="text-muted-foreground">
                    Set up your meeting and invite participants
                  </p>
                </div>

                <form onSubmit={handleCreate} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Meeting Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Weekly Team Standup"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-4 p-4 bg-muted/50 rounded-xl">
                    <h3 className="font-medium text-foreground flex items-center gap-2">
                      <Shield className="h-4 w-4 text-primary" />
                      Meeting Settings
                    </h3>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Waiting Room
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Admit participants manually
                        </p>
                      </div>
                      <Switch
                        checked={settings.waitingRoom}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, waitingRoom: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Mute on Join
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Participants join muted
                        </p>
                      </div>
                      <Switch
                        checked={settings.muteOnJoin}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, muteOnJoin: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Allow Recording
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Enable meeting recording
                        </p>
                      </div>
                      <Switch
                        checked={settings.allowRecording}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, allowRecording: checked })
                        }
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full gradient-primary text-primary-foreground shadow-glow hover:opacity-90 h-12"
                    disabled={!title.trim()}
                  >
                    Create Meeting
                  </Button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Meeting Created!
                </h2>
                <p className="text-muted-foreground mb-6">
                  "{title}" is ready. Share the code with participants.
                </p>

                <div className="bg-muted/50 rounded-xl p-6 mb-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    Meeting Code
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl font-mono font-bold text-foreground">
                      {meetingCode}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleCopy}
                      className="shrink-0"
                    >
                      {copied ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => navigate("/meeting-room")}
                    className="flex-1 gradient-primary text-primary-foreground shadow-glow hover:opacity-90 h-12"
                  >
                    Start Meeting Now
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/dashboard")}
                    className="flex-1 h-12"
                  >
                    Go to Dashboard
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default CreateMeetingPage;
