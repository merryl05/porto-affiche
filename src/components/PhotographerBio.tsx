import logo from "@/assets/logo.png";

const PhotographerBio = () => {
  return (
    <section className="max-w-[1600px] mx-auto px-3 md:px-5 pt-20 pb-12 md:pt-24 md:pb-16">
      <div className="space-y-4 text-center">
        <img src={logo} alt="CivilArchDesign Logo" className="h-20 md:h-28 mx-auto object-contain" />
        <h2 className="font-playfair text-4xl md:text-5xl text-foreground">
          CivilArchDesign
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-inter">
          DESIGN GRAPHIQUE & AFFICHES PUBLICITAIRES
        </p>
        <p className="text-sm text-foreground/80 max-w-2xl leading-relaxed mx-auto">
          Designer graphique freelancer spécialisé dans la création d'affiches publicitaires percutantes,
          de visuels de marque et de supports de communication pour entreprises et artistes.
        </p>
      </div>
    </section>
  );
};

export default PhotographerBio;
