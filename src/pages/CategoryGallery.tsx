import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import PortfolioHeader from "@/components/PortfolioHeader";
import PhotographerBio from "@/components/PhotographerBio";
import PortfolioFooter from "@/components/PortfolioFooter";
import MasonryGallery from "@/components/MasonryGallery";
import Lightbox from "@/components/Lightbox";
import SEO from "@/components/SEO";
import { getItemsByCategory, categories } from "@/data/portfolio";

const validCategories = categories.map(c => c.toLowerCase());

const CategoryGallery = () => {
  const { category } = useParams<{ category: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!category || !validCategories.includes(category.toLowerCase())) {
    return <Navigate to="/" replace />;
  }

  const categoryUpper = category.toUpperCase();
  const images = getItemsByCategory(categoryUpper);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEO
        title={`${categoryUpper} - CivilArchDesign`}
        description={`Portfolio de designs ${categoryUpper.toLowerCase()} par CivilArchDesign - Merryl Wallis SOMADO.`}
        canonicalUrl={`/category/${category}`}
      />

      <PortfolioHeader activeCategory={categoryUpper} />

      <main>
        <PhotographerBio />

        {images.length > 0 ? (
          <MasonryGallery images={images} onImageClick={handleImageClick} />
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Aucun design dans cette catégorie pour le moment.</p>
          </div>
        )}
      </main>

      {lightboxOpen && images.length > 0 && (
        <Lightbox images={images} initialIndex={lightboxIndex} onClose={() => setLightboxOpen(false)} />
      )}

      <PortfolioFooter />
    </>
  );
};

export default CategoryGallery;
