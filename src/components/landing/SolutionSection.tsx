import { QrCode, MessageSquareText, UserCheck, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: QrCode,
    title: "QR-based review growth",
    description: "Customers scan a simple QR code at your business — no apps, no friction.",
  },
  {
    icon: MessageSquareText,
    title: "Smart suggested text",
    description: "Optional pre-written review suggestions help customers post faster.",
  },
  {
    icon: UserCheck,
    title: "Customers post themselves",
    description: "Every review is posted directly by the customer on their own Google account.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Google-safe",
    description: "No fake reviews, no automation. 100% compliant with Google's review policies.",
  },
];

const SolutionSection = () => {
  return (
    <section id="solution" className="section-padding">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">The Solution</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            ReviewPilot makes review growth effortless
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-8">
          {features.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 p-6 rounded-xl border border-border hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex-shrink-0 flex items-center justify-center">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
