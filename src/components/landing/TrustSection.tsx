import { ShieldCheck, Ban, Heart, Lock } from "lucide-react";

const trustPoints = [
  { icon: ShieldCheck, text: "Google-safe review system" },
  { icon: Ban, text: "No automated posting" },
  { icon: Lock, text: "No fake or incentivized reviews" },
  { icon: Heart, text: "Built for long-term local trust" },
];

const TrustSection = () => {
  return (
    <section id="trust" className="section-padding bg-surface">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Trust & Transparency</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Built on honesty, not shortcuts
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {trustPoints.map((item) => (
            <div
              key={item.text}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="font-medium text-foreground text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
