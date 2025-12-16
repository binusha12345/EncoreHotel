import lobbyImage from "@/assets/hotel-lobby.jpg";
import roomImage from "@/assets/room-suite.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-hotel">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">About Our Hotel</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              The Berlin Encore
              <span className="block text-primary">Hotel & Suites</span>
            </h2>
            <div className="divider-gold mb-8 mx-0" />
            <p className="text-foreground/80 text-lg leading-relaxed mb-6">
              Nestled in the heart of the city, The Berlin Encore Hotel & Suites offers an 
              unparalleled blend of historic charm and contemporary luxury. Our meticulously 
              restored 1920s building features 120 elegantly appointed rooms and suites, 
              each designed to provide the ultimate in comfort and sophistication.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-8">
              From our world-class dining experiences to our rejuvenating spa services, 
              every detail has been crafted to exceed your expectations. Whether you're 
              here for business or pleasure, let us make your stay truly memorable.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <span className="font-display text-3xl md:text-4xl text-primary block">120</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Rooms</span>
              </div>
              <div className="text-center">
                <span className="font-display text-3xl md:text-4xl text-primary block">5</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Restaurants</span>
              </div>
              <div className="text-center">
                <span className="font-display text-3xl md:text-4xl text-primary block">98</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Years</span>
              </div>
            </div>
            <a href="#contact" className="btn-gold">
              Learn More
            </a>
          </div>

          {/* Images */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              <img
                src={lobbyImage}
                alt="Hotel lobby"
                className="w-full h-80 md:h-96 object-cover shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-4 md:-left-8 w-48 md:w-64 h-48 md:h-64 border-4 border-primary">
                <img
                  src={roomImage}
                  alt="Luxury suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
