import { AlertTriangle, TrendingDown, Users } from "lucide-react";

const problems = [
  {
    icon: Users,
    title: "Happy customers stay silent",
    description: "Most satisfied customers never leave a review unless reminded at the right moment.",
  },
  {
    icon: TrendingDown,
    title: "Visibility drops without reviews",
    description: "Inconsistent reviews mean your business fades in Google search results over time.",
  },
  {
    icon: AlertTriangle,
    title: "Competitors win with more reviews",
    description: "Businesses with more recent reviews are chosen first — even if yours is better.",
  },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="section-padding bg-surface">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">The Problem</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Great service alone doesn't grow your reviews
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
