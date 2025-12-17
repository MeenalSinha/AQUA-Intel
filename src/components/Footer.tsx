import { Droplets, Mail, Twitter, Github, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-aqua flex items-center justify-center">
                <Droplets className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <span className="font-bold text-lg text-background">AQUA</span>
                <span className="font-bold text-lg text-aqua">-Intel</span>
              </div>
            </div>
            <p className="text-background/70 mb-6 max-w-md">
              AI-powered water scarcity monitoring and prediction system for India. 
              Helping communities prepare for and manage water shortages effectively.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#dashboard" className="text-background/70 hover:text-aqua transition-colors">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#predictions" className="text-background/70 hover:text-aqua transition-colors">
                  AI Predictions
                </a>
              </li>
              <li>
                <a href="#report" className="text-background/70 hover:text-aqua transition-colors">
                  Report Issue
                </a>
              </li>
              <li>
                <a href="#tips" className="text-background/70 hover:text-aqua transition-colors">
                  Water Tips
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-background mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-background/70 hover:text-aqua transition-colors">
                  API Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-aqua transition-colors">
                  Data Sources
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-aqua transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-aqua transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/60">
            © 2024 AQUA-Intel. Open source project for water conservation.
          </p>
          <p className="text-sm text-background/60 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-status-critical" /> for India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
