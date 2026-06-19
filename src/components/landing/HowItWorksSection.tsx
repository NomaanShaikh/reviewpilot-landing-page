import { ScanLine, PenLine, Send } from "lucide-react";

const steps = [
  {
    icon: ScanLine,
    step: "1",
    title: "Customer scans the QR",
    description: "Place the ReviewPilot QR at your counter, table, or receipt. Customers scan in seconds.",
  },
  {
    icon: PenLine,
    step: "2",
    title: "Choose or write a review",
    description: "They pick a suggested review or write their own — completely their choice.",
  },
  {
    icon: Send,
    step: "3",
    title: "Post directly on Google",
    description: "The review is posted from their Google account — real, authentic, and Google-safe.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding bg-surface">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Three simple steps to more reviews
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                <item.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <span className="inline-block text-xs font-bold text-accent uppercase tracking-widest mb-2">
                Step {item.step}
              </span>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm max-w-xs mx-auto">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
