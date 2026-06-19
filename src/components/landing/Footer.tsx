import { Star } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4 sm:px-6 lg:px-8">
      <div className="container-narrow flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 text-accent fill-accent" />
          <span className="font-display font-bold text-foreground">ReviewPilot</span>
        </div>
        <p className="text-sm font-medium text-foreground">Review Growth System</p>
        <p className="text-sm text-muted-foreground">
          Helping local businesses build real trust on Google
        </p>
      </div>
    </footer>
  );
};

export default Footer;
