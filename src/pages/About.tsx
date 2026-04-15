import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import SEO from "@/components/SEO";
import logo from "@/assets/logo.png";

const About = () => {
  return (
    <>
      <SEO
        title="À Propos - CivilArchDesign | Merryl Wallis SOMADO"
        description="Découvrez CivilArchDesign, studio de design graphique fondé par Merryl Wallis SOMADO. Création d'affiches publicitaires et identité visuelle."
        canonicalUrl="/about"
      />

      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen">
        <section className="max-w-[1600px] mx-auto pt-20 pb-12 md:pt-24 md:pb-16">
          <div className="text-center space-y-8 mb-16 px-3 md:px-5 max-w-2xl mx-auto">
            <div className="space-y-4">
              <img src={logo} alt="CivilArchDesign Logo" className="h-24 md:h-32 mx-auto object-contain" />
              <h1 className="font-playfair text-4xl md:text-5xl text-foreground">
                Merryl Wallis SOMADO
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-primary font-inter font-bold">
                FONDATEUR — CIVILARCHDESIGN
              </p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto px-3 md:px-5 space-y-8 text-center text-foreground/80 text-sm leading-relaxed mb-16">
            <p>
              Designer graphique freelancer passionné par la communication visuelle. Je crée des affiches publicitaires
              percutantes, des identités de marque mémorables et des supports de communication qui captivent et convertissent.
            </p>

            <p>
              De la conception à la réalisation, je transforme les idées de mes clients en visuels professionnels
              adaptés à leurs besoins : flyers, bannières, pochettes d'album, cartes de visite et bien plus encore.
              Chaque projet est une opportunité de raconter une histoire visuelle unique.
            </p>

            <div className="pt-8">
              <h2 className="font-playfair text-xl text-foreground mb-4">Services</h2>
              <p className="text-foreground/70 text-xs uppercase tracking-wider leading-loose">
                Affiches publicitaires / Flyers & Brochures / Identité visuelle / 
                Pochettes d'album / Bannières & Bâches / Cartes de visite / Design réseaux sociaux
              </p>
            </div>

            <div className="pt-4">
              <h2 className="font-playfair text-xl text-foreground mb-4">Secteurs</h2>
              <p className="text-foreground/70 text-xs uppercase tracking-wider leading-loose">
                Construction & BTP / Mode & Couture / Musique & Divertissement / 
                Commerce & Services / Événementiel
              </p>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/22893512256"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-inter text-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-md"
              >
                Contactez-moi via WhatsApp
              </a>
              <a
                href="mailto:merrylwallisso@gmail.com"
                className="inline-flex items-center justify-center px-8 py-3 border border-primary text-primary font-inter text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors rounded-md"
              >
                Envoyer un email
              </a>
            </div>
          </div>
        </section>
      </main>

      <PortfolioFooter />
    </>
  );
};

export default About;
