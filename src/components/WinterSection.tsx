import winterImage from "@/assets/winter-scene.jpg";

const WinterSection = () => {
  return (
    <section className="relative py-32 md:py-40">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={winterImage}
          alt="Cozy winter scene at the hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-hotel">
        <div className="max-w-xl ml-auto text-right">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Winter is here
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            The Pleasure
            <span className="block text-primary italic">Can Come</span>
          </h2>
          <p className="text-foreground/80 text-lg mb-8">
            Escape the cold and embrace warmth. Our winter packages include fireside 
            dining, spa treatments, and cozy accommodations designed for the season.
          </p>
          <a href="#contact" className="btn-gold">
            Winter Offers
          </a>
        </div>
      </div>
    </section>
  );
};

export default WinterSection;
