import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  explore: [
    { label: "Our Story", href: "#about" },
    { label: "Rooms & Suites", href: "#rooms" },
    { label: "Dining", href: "#dining" },
    { label: "Events", href: "#events" },
    { label: "Gallery", href: "#" },
  ],
  services: [
    { label: "Spa & Wellness", href: "#" },
    { label: "Business Center", href: "#" },
    { label: "Concierge", href: "#" },
    { label: "Valet Parking", href: "#" },
    { label: "Airport Transfer", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cancellation Policy", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" },
];

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container-hotel section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block mb-6">
              <span className="font-display text-2xl tracking-[0.3em] text-primary block">ENCORE</span>
              <span className="text-xs tracking-[0.4em] text-muted-foreground uppercase">Hotel & Suites</span>
            </a>
            <p className="text-foreground/70 mb-6 leading-relaxed max-w-sm">
              Experience the art of hospitality at The Berlin Encore Hotel & Suites. 
              Where timeless elegance meets modern luxury.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-foreground mb-4 tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/70 text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-foreground mb-4 tracking-wider">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/70 text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-foreground mb-4 tracking-wider">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/70 text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/50 text-sm">
            © {new Date().getFullYear()} The Berlin Encore Hotel & Suites. All rights reserved.
          </p>
          <p className="text-foreground/50 text-sm">
            Designed with elegance in mind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
