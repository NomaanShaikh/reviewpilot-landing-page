import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Review Growth – Monthly",
    highlight: false,
    features: ["QR-based review system", "Suggested review text", "Monthly billing"],
  },
  {
    name: "Review Growth – Annual",
    badge: "Best Value",
    highlight: true,
    features: ["Everything in Monthly", "Annual billing savings", "Priority support"],
  },
  {
    name: "Review Authority – Premium",
    highlight: false,
    features: ["Everything in Annual", "Advanced features", "Dedicated account manager"],
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Simple plans for every business
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-8 border ${
                plan.highlight
                  ? "border-accent bg-primary text-primary-foreground shadow-xl shadow-primary/15 scale-105"
                  : "border-border bg-card"
              } transition-shadow hover:shadow-lg relative`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {plan.badge}
                </span>
              )}
              <h3 className="font-display font-bold text-lg mb-6">{plan.name}</h3>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className={`h-4 w-4 flex-shrink-0 ${plan.highlight ? "text-accent" : "text-accent"}`} />
                    <span className={plan.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/918975050549?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20ReviewPilot"
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 ${
                  plan.highlight
                    ? "bg-accent text-accent-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                Request Demo
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8">
          Pricing shared during demo based on business needs
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
