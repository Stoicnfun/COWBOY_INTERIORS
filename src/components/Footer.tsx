const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-xl font-bold text-background tracking-tight">
            COW BOY <span className="text-primary">ARCHITECT</span>
          </div>
          <div className="flex gap-8">
            {["Home", "Services", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-background/50 hover:text-primary text-sm transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="text-background/30 text-xs">
            © 2026 Cow Boy Architect & Interior. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
