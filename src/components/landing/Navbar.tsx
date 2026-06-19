import { Star } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container-narrow flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <Star className="h-6 w-6 text-accent fill-accent" />
          <span className="font-display font-bold text-xl text-foreground">ReviewPilot</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#problem" className="hover:text-foreground transition-colors">Why</a>
          <a href="#solution" className="hover:text-foreground transition-colors">Solution</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <a
          href="https://wa.me/918975050549?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20ReviewPilot"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Request Demo
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
