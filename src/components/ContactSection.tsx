import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for your inquiry. We'll respond within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container-hotel">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Get in Touch</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Contact Us
          </h2>
          <div className="divider-gold mb-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="font-display text-2xl text-foreground mb-6">
              Sign Up to our Newsletter
            </h3>
            <p className="text-foreground/70 mb-8 leading-relaxed">
              Stay informed about our latest offers, events, and exclusive packages. 
              Join our newsletter for monthly updates and special promotions.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-foreground font-medium">Address</p>
                  <p className="text-foreground/70 text-sm">
                    123 Elegance Boulevard<br />
                    Berlin, Germany 10115
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-foreground font-medium">Phone</p>
                  <p className="text-foreground/70 text-sm">+49 30 1234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-foreground font-medium">Email</p>
                  <p className="text-foreground/70 text-sm">reservations@berlinencore.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1" size={20} />
                <div>
                  <p className="text-foreground font-medium">Reception Hours</p>
                  <p className="text-foreground/70 text-sm">24/7 Available</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-muted h-64 flex items-center justify-center border border-border">
              <div className="text-center">
                <MapPin className="text-primary mx-auto mb-2" size={32} />
                <p className="text-muted-foreground text-sm">Interactive Map</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background border border-border p-8 md:p-10">
            <h3 className="font-display text-2xl text-foreground mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm text-foreground/80 mb-2 block">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-muted border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="text-sm text-foreground/80 mb-2 block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-muted border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="text-sm text-foreground/80 mb-2 block">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-muted border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div>
                <label className="text-sm text-foreground/80 mb-2 block">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full bg-muted border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>
              <button type="submit" className="btn-gold w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
