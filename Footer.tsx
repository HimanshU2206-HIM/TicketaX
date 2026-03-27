import { Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-border bg-card/50">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Ticket className="h-6 w-6 text-primary" />
            <span className="font-heading text-lg font-bold text-foreground">
              Ticket<span className="text-gradient-primary">aX</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your gateway to movies, concerts, and live events across India.
          </p>
        </div>
        {[
          { title: 'Explore', links: [{ to: '/events', label: 'All Events' }, { to: '/movies', label: 'Movies' }, { to: '/concerts', label: 'Concerts' }] },
          { title: 'Company', links: [{ to: '#', label: 'About Us' }, { to: '#', label: 'Careers' }, { to: '#', label: 'Contact' }] },
          { title: 'Support', links: [{ to: '#', label: 'Help Center' }, { to: '#', label: 'Terms' }, { to: '#', label: 'Privacy' }] },
        ].map((section) => (
          <div key={section.title}>
            <h4 className="font-heading font-semibold text-foreground mb-4">{section.title}</h4>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
        © 2026 TicketaX. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
