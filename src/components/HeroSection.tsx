import heroImage from "@/assets/hero-hotel.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="The Berlin Encore Hotel & Suites exterior at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-primary text-sm md:text-base tracking-[0.4em] uppercase mb-6 animate-fade-up opacity-0">
          Welcome to
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 animate-fade-up opacity-0 delay-100">
          The Berlin Encore
          <span className="block text-primary mt-2">Hotel & Suites</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto animate-fade-up opacity-0 delay-200">
          Experience timeless elegance and modern luxury in the heart of the city
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0 delay-300">
          <a href="#rooms" className="btn-gold">
            Explore Rooms
          </a>
          <a href="#about" className="btn-outline-gold">
            Discover More
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
