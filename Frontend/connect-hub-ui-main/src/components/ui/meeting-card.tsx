import { motion } from "framer-motion";
import { Calendar, Clock, Users, MoreVertical, Play, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MeetingCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: number;
  status: "upcoming" | "completed" | "live";
  onJoin?: () => void;
  onDelete?: () => void;
}

const MeetingCard = ({
  title,
  date,
  time,
  participants,
  status,
  onJoin,
  onDelete,
}: MeetingCardProps) => {
  const statusStyles = {
    upcoming: "bg-primary/10 text-primary",
    completed: "bg-muted text-muted-foreground",
    live: "bg-success/10 text-success",
  };

  const statusLabels = {
    upcoming: "Upcoming",
    completed: "Completed",
    live: "Live Now",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{title}</h3>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusStyles[status]}`}
          >
            {status === "live" && (
              <span className="w-1.5 h-1.5 rounded-full bg-success mr-1.5 animate-pulse" />
            )}
            {statusLabels[status]}
          </span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onJoin} className="text-primary">
              <Play className="h-4 w-4 mr-2" />
              {status === "completed" ? "View Summary" : "Join Meeting"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDelete} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          <span>{time}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="h-4 w-4" />
          <span>{participants}</span>
        </div>
      </div>

      {(status === "upcoming" || status === "live") && (
        <Button
          onClick={onJoin}
          className="w-full mt-4 gradient-primary text-primary-foreground hover:opacity-90"
        >
          {status === "live" ? "Join Now" : "Join Meeting"}
        </Button>
      )}
    </motion.div>
  );
};

export default MeetingCard;
