import { useState } from "react";
import PortfolioHeader from "@/components/PortfolioHeader";
import PhotographerBio from "@/components/PhotographerBio";
import PortfolioFooter from "@/components/PortfolioFooter";
import MasonryGallery from "@/components/MasonryGallery";
import Lightbox from "@/components/Lightbox";
import SEO from "@/components/SEO";
import { portfolioItems } from "@/data/portfolio";

const Index = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "CivilArchDesign",
    "description": "Designer graphique freelancer spécialisé dans la création d'affiches publicitaires, visuels de marque et supports de communication.",
    "url": "https://civilarchdesign.com",
    "telephone": "+22893512256",
    "email": "merrylwallisso@gmail.com",
    "founder": {
      "@type": "Person",
      "name": "Merryl Wallis SOMADO"
    },
    "knowsAbout": [
      "Design graphique",
      "Affiches publicitaires",
      "Identité visuelle",
      "Communication visuelle"
    ]
  };

  return (
    <>
      <SEO
        title="CivilArchDesign - Design Graphique & Affiches Publicitaires"
        description="Designer graphique freelancer spécialisé dans la création d'affiches publicitaires percutantes et de visuels de marque pour entreprises et artistes."
        canonicalUrl="/"
        ogType="website"
        jsonLd={jsonLd}
      />

      <PortfolioHeader activeCategory="TOUS" />
      
      <main>
        <PhotographerBio />

        {portfolioItems.length > 0 && (
          <MasonryGallery
            images={portfolioItems}
            onImageClick={handleImageClick}
          />
        )}
      </main>

      {lightboxOpen && portfolioItems.length > 0 && (
        <Lightbox
          images={portfolioItems}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <PortfolioFooter />
    </>
  );
};

export default Index;
