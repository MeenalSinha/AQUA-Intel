import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Users } from "lucide-react";
import heroImage from "@/assets/hero-water.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-aqua/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ocean/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-wave/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aqua-light border border-aqua/20 mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
            <span className="text-sm font-medium text-aqua-dark">AI-Powered Water Intelligence for India</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Predict Water</span>
            <br />
            <span className="text-gradient-ocean">Scarcity Before It Hits</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            AQUA-Intel uses real-time data and AI predictions to monitor water stress levels, 
            send early alerts, and help communities prepare for water shortages.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" className="group">
              Check Your Area's Water Status
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="glass" size="xl">
              How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex flex-col items-center p-6 rounded-2xl glass border border-ocean/10">
              <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center mb-3">
                <Shield className="w-6 h-6 text-ocean" />
              </div>
              <span className="text-3xl font-bold text-foreground mb-1">500+</span>
              <span className="text-sm text-muted-foreground">Districts Monitored</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl glass border border-ocean/10">
              <div className="w-12 h-12 rounded-xl bg-aqua-light flex items-center justify-center mb-3">
                <Zap className="w-6 h-6 text-aqua" />
              </div>
              <span className="text-3xl font-bold text-foreground mb-1">14 Days</span>
              <span className="text-sm text-muted-foreground">Advance Predictions</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl glass border border-ocean/10">
              <div className="w-12 h-12 rounded-xl bg-wave-light flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-wave" />
              </div>
              <span className="text-3xl font-bold text-foreground mb-1">10K+</span>
              <span className="text-sm text-muted-foreground">Community Reports</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
