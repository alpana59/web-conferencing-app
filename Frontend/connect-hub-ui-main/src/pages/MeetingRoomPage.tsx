import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Shield } from "lucide-react";
import VideoGrid from "@/components/meeting/VideoGrid";
import MeetingControls from "@/components/meeting/MeetingControls";
import ChatPanel from "@/components/meeting/ChatPanel";

const mockParticipants = [
  {
    id: "1",
    name: "You",
    isMuted: false,
    isVideoOff: false,
    isSpeaking: false,
    isPinned: false,
  },
  {
    id: "2",
    name: "Sarah Chen",
    isMuted: false,
    isVideoOff: false,
    isSpeaking: true,
    isPinned: false,
  },
  {
    id: "3",
    name: "Mike Johnson",
    isMuted: true,
    isVideoOff: false,
    isSpeaking: false,
    isPinned: false,
  },
  {
    id: "4",
    name: "Emily Davis",
    isMuted: false,
    isVideoOff: true,
    isSpeaking: false,
    isPinned: false,
  },
];

const MeetingRoomPage = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);

  const handleLeave = () => {
    navigate("/dashboard");
  };

  return (
    <div className="h-screen bg-foreground flex flex-col overflow-hidden">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-4 py-3 bg-foreground/95 border-b border-muted-foreground/20"
      >
        <div className="flex items-center gap-4">
          <h1 className="text-background font-semibold">Weekly Team Standup</h1>
          <span className="px-2 py-1 rounded-full bg-success/20 text-success text-xs font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Live
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>00:15:32</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-success" />
            <span className="text-success">Encrypted</span>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video grid */}
        <div className="flex-1 p-4 overflow-hidden">
          <VideoGrid participants={mockParticipants} />
        </div>

        {/* Chat panel */}
        <AnimatePresence>
          {isChatOpen && (
            <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
          )}
        </AnimatePresence>

        {/* Participants panel */}
        <AnimatePresence>
          {isParticipantsOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-72 bg-card border-l border-border p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">
                  Participants ({mockParticipants.length})
                </h3>
              </div>
              <div className="space-y-2">
                {mockParticipants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50"
                  >
                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                      {participant.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <span className="text-sm text-foreground flex-1">
                      {participant.name}
                    </span>
                    {participant.isSpeaking && (
                      <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="p-4 flex justify-center bg-foreground/95">
        <MeetingControls
          isMuted={isMuted}
          isVideoOff={isVideoOff}
          isScreenSharing={isScreenSharing}
          isChatOpen={isChatOpen}
          isParticipantsOpen={isParticipantsOpen}
          onToggleMute={() => setIsMuted(!isMuted)}
          onToggleVideo={() => setIsVideoOff(!isVideoOff)}
          onToggleScreenShare={() => setIsScreenSharing(!isScreenSharing)}
          onToggleChat={() => {
            setIsChatOpen(!isChatOpen);
            if (isParticipantsOpen) setIsParticipantsOpen(false);
          }}
          onToggleParticipants={() => {
            setIsParticipantsOpen(!isParticipantsOpen);
            if (isChatOpen) setIsChatOpen(false);
          }}
          onLeave={handleLeave}
        />
      </div>
    </div>
  );
};

export default MeetingRoomPage;
