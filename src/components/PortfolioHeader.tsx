import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import FocusTrap from "focus-trap-react";
import { TextRoll } from "@/components/ui/text-roll";

interface PortfolioHeaderProps {
  activeCategory: string;
}

const categories = [
  "TOUS",
  "CONSTRUCTION",
  "MODE",
  "DIGITAL",
];

const PortfolioHeader = ({ activeCategory }: PortfolioHeaderProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between md:justify-center px-3 md:px-5 py-3 gap-3">
        <Link
          to="/"
          className="text-[10px] md:text-[11px] uppercase tracking-widest text-primary hover:text-foreground transition-colors font-inter whitespace-nowrap font-bold"
          onMouseEnter={() => setHoveredItem('name')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          {hoveredItem === 'name' ? (
            <TextRoll duration={0.3} getEnterDelay={(i) => i * 0.02} getExitDelay={(i) => i * 0.02}>
              CIVILARCHDESIGN
            </TextRoll>
          ) : "CIVILARCHDESIGN"}
        </Link>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden p-2 text-foreground/70 hover:text-foreground transition-colors"
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={20} />
        </button>

        <div className="hidden md:flex items-center gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
              onMouseEnter={() => setHoveredItem(category)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`text-[10px] md:text-[11px] uppercase tracking-widest font-inter transition-colors whitespace-nowrap ${
                activeCategory === category
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground/80"
              }`}
            >
              {hoveredItem === category ? (
                <TextRoll duration={0.3} getEnterDelay={(i) => i * 0.02} getExitDelay={(i) => i * 0.02}>
                  {category}
                </TextRoll>
              ) : category}
            </Link>
          ))}
          
          <Link
            to="/about"
            className="text-[10px] md:text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-inter whitespace-nowrap"
            onMouseEnter={() => setHoveredItem('about')}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {hoveredItem === 'about' ? (
              <TextRoll duration={0.3} getEnterDelay={(i) => i * 0.02} getExitDelay={(i) => i * 0.02}>
                À PROPOS
              </TextRoll>
            ) : "À PROPOS"}
          </Link>

          <Link
            to="/contact"
            className="text-[10px] md:text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-inter whitespace-nowrap"
            onMouseEnter={() => setHoveredItem('contact')}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {hoveredItem === 'contact' ? (
              <TextRoll duration={0.3} getEnterDelay={(i) => i * 0.02} getExitDelay={(i) => i * 0.02}>
                CONTACT
              </TextRoll>
            ) : "CONTACT"}
          </Link>
        </div>

        {mobileMenuOpen && (
          <FocusTrap>
            <div className="fixed inset-0 bg-background z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
              <div className="flex justify-end p-5">
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-foreground/70 hover:text-foreground transition-colors" aria-label="Close navigation menu">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col items-center justify-center gap-8 px-8 pt-12">
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/category/${category.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg uppercase tracking-widest font-inter transition-colors ${
                      activeCategory === category ? "text-primary font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {category}
                  </Link>
                ))}
                <div className="w-16 h-px bg-border"></div>
                <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-inter">
                  À PROPOS
                </Link>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-inter">
                  CONTACT
                </Link>
              </nav>
            </div>
          </FocusTrap>
        )}
      </div>
    </header>
  );
};

export default PortfolioHeader;
