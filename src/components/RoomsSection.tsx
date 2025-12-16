import roomSuite from "@/assets/room-suite.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import { ArrowRight } from "lucide-react";

const rooms = [
  {
    name: "Presidential Suite",
    description: "Luxurious suite featuring a separate living area, marble bathroom, and panoramic city views.",
    price: "$450",
    image: roomSuite,
    size: "85 m²",
  },
  {
    name: "Deluxe Room",
    description: "Spacious room with premium amenities, king-size bed, and elegant decor throughout.",
    price: "$280",
    image: roomDeluxe,
    size: "45 m²",
  },
  {
    name: "Classic Room",
    description: "Comfortable and stylish accommodations perfect for business or leisure travelers.",
    price: "$180",
    image: roomStandard,
    size: "32 m²",
  },
];

const RoomsSection = () => {
  return (
    <section id="rooms" className="section-padding bg-card">
      <div className="container-hotel">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Accommodations</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Rooms & Suites
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Each of our rooms is thoughtfully designed to provide comfort, elegance, 
            and all the amenities you need for a perfect stay.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={room.name}
              className="group bg-background border border-border overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 font-display">
                  {room.price}<span className="text-xs">/night</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl text-foreground">{room.name}</h3>
                  <span className="text-sm text-muted-foreground">{room.size}</span>
                </div>
                <p className="text-foreground/70 text-sm mb-4 leading-relaxed">
                  {room.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary text-sm tracking-wider uppercase hover:gap-4 transition-all duration-300"
                >
                  Book Now <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <a href="#contact" className="btn-outline-gold">
            View All Rooms
          </a>
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
