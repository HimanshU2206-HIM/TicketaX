import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import EventCard from './EventCard';
import { supabase } from '@/integrations/supabase/client';

const FeaturedEvents = () => {
  const { data: events = [] } = useQuery({
    queryKey: ['featured-events'],
    queryFn: async () => {
      const { data, error } = await supabase.from('events').select('*').order('date', { ascending: true }).limit(6);
      if (error) throw error;
      return data;
    },
  });

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Trending <span className="text-gradient-primary">Now</span>
            </h2>
            <p className="text-muted-foreground mt-2">Don't miss out on the hottest events</p>
          </div>
          <Link to="/events" className="hidden md:flex items-center gap-2 text-sm text-primary hover:underline font-medium">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
          <Link to="/events" className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium">
            View all events <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
