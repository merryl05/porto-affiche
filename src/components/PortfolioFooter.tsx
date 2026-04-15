const PortfolioFooter = () => {
  return (
    <footer className="max-w-[1600px] mx-auto px-3 md:px-5 pb-16">
      <div className="text-center text-[10px] uppercase tracking-widest font-inter text-muted-foreground">
        <a
          href="mailto:merrylwallisso@gmail.com"
          className="hover:text-primary transition-colors"
        >
          E: merrylwallisso@gmail.com
        </a>
        <span className="mx-2">/</span>
        <a
          href="https://wa.me/22893512256"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          WhatsApp: 93 51 22 56
        </a>
        <span className="mx-2">/</span>
        <span className="text-muted-foreground">
          © {new Date().getFullYear()} CivilArchDesign
        </span>
      </div>
    </footer>
  );
};

export default PortfolioFooter;
