import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Search, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cities } from '@/data/mockEvents';

const HeroSection = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate(selectedCity ? `/events?city=${selectedCity}` : '/events');
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px]" />
      <div className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-secondary/5 blur-[100px]" />

      <div className="relative container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Your gateway to unforgettable experiences</span>
          </div>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
            Book Your Next
            <br />
            <span className="text-gradient-primary">Experience</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover movies, concerts, and music festivals near you. 
            Get instant QR tickets and never miss a moment.
          </p>

          {/* Search / City Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-lg mx-auto mt-8"
          >
            <div className="flex flex-col sm:flex-row gap-3 glass rounded-xl p-3">
              <div className="flex items-center gap-2 flex-1 bg-muted/50 rounded-lg px-4 py-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-foreground text-sm w-full outline-none appearance-none cursor-pointer"
                >
                  <option value="" className="bg-card text-foreground">Select your city</option>
                  {cities.map((city) => (
                    <option key={city} value={city} className="bg-card text-foreground">
                      {city}
                    </option>
                  ))}
                </select>
              </div>
              <Button
                onClick={handleExplore}
                className="bg-gradient-primary text-primary-foreground font-semibold px-8 py-3 hover:opacity-90 transition-opacity"
              >
                <Search className="h-4 w-4 mr-2" />
                Explore
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex justify-center gap-8 md:gap-16 pt-12"
          >
            {[
              { value: '500+', label: 'Events' },
              { value: '50K+', label: 'Tickets Sold' },
              { value: '8', label: 'Cities' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
