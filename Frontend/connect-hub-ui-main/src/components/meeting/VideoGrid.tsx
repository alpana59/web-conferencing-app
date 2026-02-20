import { motion } from "framer-motion";
import { Mic, MicOff, Video, VideoOff, Pin } from "lucide-react";

interface Participant {
  id: string;
  name: string;
  avatar?: string;
  isMuted: boolean;
  isVideoOff: boolean;
  isSpeaking: boolean;
  isPinned?: boolean;
}

interface VideoGridProps {
  participants: Participant[];
  layout?: "grid" | "spotlight";
}

const VideoGrid = ({ participants, layout = "grid" }: VideoGridProps) => {
  const getGridCols = () => {
    const count = participants.length;
    if (count <= 1) return "grid-cols-1";
    if (count <= 2) return "grid-cols-1 md:grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 6) return "grid-cols-2 md:grid-cols-3";
    return "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
  };

  const pinnedParticipant = participants.find((p) => p.isPinned);
  const otherParticipants = participants.filter((p) => !p.isPinned);

  if (layout === "spotlight" && pinnedParticipant) {
    return (
      <div className="h-full flex flex-col gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 relative rounded-2xl overflow-hidden bg-foreground/5"
        >
          <ParticipantTile participant={pinnedParticipant} isLarge />
        </motion.div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {otherParticipants.map((participant) => (
            <motion.div
              key={participant.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden"
            >
              <ParticipantTile participant={participant} />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`grid ${getGridCols()} gap-4 h-full`}>
      {participants.map((participant, index) => (
        <motion.div
          key={participant.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          className="relative rounded-2xl overflow-hidden bg-foreground/5 min-h-[200px]"
        >
          <ParticipantTile participant={participant} />
        </motion.div>
      ))}
    </div>
  );
};

const ParticipantTile = ({
  participant,
  isLarge = false,
}: {
  participant: Participant;
  isLarge?: boolean;
}) => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
      {participant.isVideoOff ? (
        <div
          className={`${
            isLarge ? "w-24 h-24 text-3xl" : "w-16 h-16 text-xl"
          } rounded-full gradient-primary flex items-center justify-center font-bold text-primary-foreground`}
        >
          {participant.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)}
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />
      )}

      {/* Speaking indicator */}
      {participant.isSpeaking && (
        <div className="absolute inset-0 border-4 border-primary rounded-2xl animate-pulse" />
      )}

      {/* Participant info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
        <div className="flex items-center justify-between">
          <span className="text-white font-medium text-sm truncate">
            {participant.name}
          </span>
          <div className="flex items-center gap-2">
            {participant.isPinned && <Pin className="h-3 w-3 text-primary" />}
            {participant.isMuted ? (
              <MicOff className="h-4 w-4 text-destructive" />
            ) : (
              <Mic className="h-4 w-4 text-white" />
            )}
            {participant.isVideoOff && (
              <VideoOff className="h-4 w-4 text-destructive" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGrid;
