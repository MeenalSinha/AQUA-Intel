import { Droplets, Bell, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-ocean/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-ocean flex items-center justify-center shadow-ocean-sm">
              <Droplets className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-lg text-foreground">AQUA</span>
              <span className="font-bold text-lg text-aqua">-Intel</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </a>
            <a href="#predictions" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Predictions
            </a>
            <a href="#report" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Report Issue
            </a>
            <a href="#tips" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Water Tips
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="glass" size="sm" className="gap-2">
              <MapPin className="w-4 h-4" />
              Select Location
            </Button>
            <Button variant="ocean" size="sm" className="gap-2">
              <Bell className="w-4 h-4" />
              Alerts
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-ocean/10">
            <nav className="flex flex-col gap-2">
              <a href="#dashboard" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                Dashboard
              </a>
              <a href="#predictions" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                Predictions
              </a>
              <a href="#report" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                Report Issue
              </a>
              <a href="#tips" className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                Water Tips
              </a>
              <div className="flex gap-2 mt-2 px-4">
                <Button variant="glass" size="sm" className="flex-1 gap-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </Button>
                <Button variant="ocean" size="sm" className="flex-1 gap-2">
                  <Bell className="w-4 h-4" />
                  Alerts
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
