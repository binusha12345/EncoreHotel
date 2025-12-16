import weddingImage from "@/assets/wedding.jpg";
import { Check, Star, Crown, Sparkles, Heart } from "lucide-react";

const packages = [
  { name: "Intimate", guests: "Up to 50", price: "$5,000", icon: Heart, featured: false },
  { name: "Classic", guests: "Up to 150", price: "$12,000", icon: Star, featured: true, badge: "Most Popular" },
  { name: "Grand", guests: "Up to 300", price: "$25,000", icon: Sparkles, featured: false },
  { name: "Royal", guests: "Up to 500", price: "$45,000", icon: Crown, featured: false },
];

const features = [
  "Dedicated event coordinator",
  "Custom menu planning",
  "Floral arrangements",
  "Photography package",
  "Honeymoon suite",
  "Complimentary tasting",
];

const EventsSection = () => {
  return (
    <section id="events" className="section-padding bg-background">
      <div className="container-hotel">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Celebrate With Us</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Weddings & Events
          </h2>
          <div className="divider-gold mb-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src={weddingImage}
              alt="Elegant wedding at The Berlin Encore"
              className="w-full h-96 lg:h-[500px] object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 md:p-8">
              <span className="font-display text-3xl block">Your Perfect</span>
              <span className="text-sm tracking-wider uppercase">Wedding Awaits</span>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
              Create unforgettable memories at The Berlin Encore. Our stunning ballrooms 
              and gardens provide the perfect backdrop for your special day, while our 
              experienced team ensures every detail is flawless.
            </p>

            {/* Packages - Enhanced */}
            <div className="mb-10">
              <h3 className="font-display text-xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-primary"></span>
                Wedding Packages
                <span className="w-8 h-[1px] bg-primary"></span>
              </h3>
              <div className="space-y-4">
                {packages.map((pkg) => {
                  const IconComponent = pkg.icon;
                  return (
                    <div
                      key={pkg.name}
                      className={`group relative flex items-center justify-between p-5 transition-all duration-500 cursor-pointer ${
                        pkg.featured
                          ? "bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border-l-4 border-l-primary border border-primary/30 shadow-lg shadow-primary/10"
                          : "border border-border hover:border-primary/50 hover:bg-muted/30"
                      }`}
                    >
                      {/* Featured Badge */}
                      {pkg.badge && (
                        <div className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs px-3 py-1 tracking-wider uppercase font-medium">
                          {pkg.badge}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4">
                        {/* Icon */}
                        <div className={`w-10 h-10 flex items-center justify-center transition-all duration-300 ${
                          pkg.featured
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                        }`}>
                          <IconComponent size={18} />
                        </div>
                        
                        <div>
                          <span className={`font-display text-lg block ${
                            pkg.featured ? "text-primary" : "text-foreground"
                          }`}>
                            {pkg.name}
                          </span>
                          <span className="text-muted-foreground text-sm">{pkg.guests}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`font-display text-2xl ${
                          pkg.featured ? "text-primary" : "text-foreground group-hover:text-primary"
                        } transition-colors`}>
                          {pkg.price}
                        </span>
                        <span className="text-muted-foreground text-xs block">starting from</span>
                      </div>
                      
                      {/* Hover line effect */}
                      <div className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-500 ${
                        pkg.featured ? "w-full" : "w-0 group-hover:w-full"
                      }`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Features - Enhanced */}
            <div className="mb-10 p-6 bg-card/50 border border-border">
              <h3 className="font-display text-xl text-foreground mb-5 flex items-center gap-2">
                <Sparkles size={18} className="text-primary" />
                All Packages Include
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div 
                    key={feature} 
                    className="flex items-center gap-3 text-foreground/80 text-sm group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-primary" />
                    </div>
                    <span className="group-hover:text-primary transition-colors">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn-gold inline-flex items-center gap-2">
              <Heart size={16} />
              Request Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
