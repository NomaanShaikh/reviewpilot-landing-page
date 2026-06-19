import { MessageCircle, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <div className="max-w-xl mx-auto text-center space-y-6">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest">Get In Touch</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            See ReviewPilot in action
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Interested in seeing how ReviewPilot works? Get in touch for a quick demo.
          </p>
          <div className="flex items-center justify-center gap-2 text-foreground font-medium">
            <Phone className="h-5 w-5 text-accent" />
            <span>+91 8975050549</span>
          </div>
          <a
            href="https://wa.me/918975050549?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20ReviewPilot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[hsl(142,70%,40%)] text-[hsl(0,0%,100%)] px-8 py-3.5 rounded-lg text-base font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            <MessageCircle className="h-5 w-5" />
            Request Demo on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
