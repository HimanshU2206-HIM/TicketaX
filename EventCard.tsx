import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Star, Music, Film } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Tables } from '@/integrations/supabase/types';

interface EventCardProps {
  event: Tables<'events'>;
  index?: number;
}

const typeIcon: Record<string, typeof Film> = {
  movie: Film,
  concert: Music,
  'music-festival': Music,
};

const typeBadgeClass: Record<string, string> = {
  movie: 'bg-accent/20 text-accent-foreground border-accent/30',
  concert: 'bg-secondary/20 text-secondary border-secondary/30',
  'music-festival': 'bg-primary/20 text-primary border-primary/30',
};

const EventCard = ({ event, index = 0 }: EventCardProps) => {
  const Icon = typeIcon[event.type] || Music;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link to={`/event/${event.id}`}>
        <div className="group relative rounded-lg overflow-hidden bg-gradient-card border border-border shadow-card hover:shadow-glow transition-all duration-300 hover:border-primary/30">
          <div className="relative h-48 bg-muted overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 flex items-center justify-center">
              <Icon className="h-16 w-16 text-muted-foreground/30" />
            </div>
            <div className="absolute top-3 left-3">
              <Badge className={`${typeBadgeClass[event.type] || ''} border text-xs font-medium`}>
                {event.type === 'music-festival' ? 'Festival' : event.type === 'movie' ? 'Movie' : 'Concert'}
              </Badge>
            </div>
            {event.rating && (
              <div className="absolute top-3 right-3 flex items-center gap-1 glass rounded-full px-2 py-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium text-foreground">{Number(event.rating)}</span>
              </div>
            )}
          </div>

          <div className="p-4 space-y-3">
            <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {event.title}
            </h3>
            {event.artist && <p className="text-sm text-muted-foreground">{event.artist}</p>}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <Clock className="h-3.5 w-3.5 ml-2" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="line-clamp-1">{event.venue}, {event.city}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="font-heading font-bold text-lg text-primary">₹{event.price.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">{event.available_seats} seats left</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default EventCard;
