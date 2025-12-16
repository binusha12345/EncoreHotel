import entertainmentImage from "@/assets/entertainment.jpg";

const EntertainmentSection = () => {
  return (
    <section id="dining" className="relative">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={entertainmentImage}
          alt="Live entertainment at Austin Country Theater"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="container-hotel">
          <div className="max-w-xl">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Live Entertainment
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
              Austin Country
              <span className="block text-primary">Theater</span>
            </h2>
            <div className="divider-gold mb-8 mx-0" />
            <p className="text-foreground/80 text-lg mb-6 leading-relaxed">
              Experience the soul of American music at our exclusive Austin Country Theater. 
              Every weekend, enjoy live performances from renowned artists and emerging talents 
              in an intimate setting.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-foreground/70">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Live country & western music every Friday & Saturday
              </li>
              <li className="flex items-center gap-3 text-foreground/70">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Craft cocktails and southern cuisine
              </li>
              <li className="flex items-center gap-3 text-foreground/70">
                <span className="w-2 h-2 bg-primary rounded-full" />
                VIP seating available for hotel guests
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-gold">
                Reserve Seats
              </a>
              <a href="#" className="btn-outline-gold">
                View Schedule
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EntertainmentSection;
