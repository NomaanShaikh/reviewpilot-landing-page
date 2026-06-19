import heroImage from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Turn happy customers into{" "}
            <span className="text-accent">Google reviews</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed">
            A simple, Google-safe system trusted by local businesses to grow real reviews consistently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="https://wa.me/918975050549?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20ReviewPilot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-base font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              Request a Demo
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            Already helping early local businesses improve their Google visibility
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <img
            src={heroImage}
            alt="ReviewPilot – QR-based Google review system illustration"
            className="w-full max-w-md rounded-2xl shadow-2xl shadow-primary/10"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
