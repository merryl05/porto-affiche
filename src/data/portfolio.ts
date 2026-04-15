import novobat from "@/assets/portfolio/novobat.webp";
import acBuilding from "@/assets/portfolio/ac-building.webp";
import menuiserie from "@/assets/portfolio/menuiserie.webp";
import coutureChic from "@/assets/portfolio/couture-chic.webp";
import kemaSmoke from "@/assets/portfolio/kema-smoke.webp";
import netflix from "@/assets/portfolio/netflix.webp";
import netflix2 from "@/assets/portfolio/netflix-2.webp";
import johnPaul from "@/assets/portfolio/john-paul.webp";

export interface PortfolioItem {
  src: string;
  highResSrc: string;
  alt: string;
  title: string;
  client: string;
  category: string;
  details: string;
  width: number;
  height: number;
}

export const portfolioItems: PortfolioItem[] = [
  {
    src: novobat,
    highResSrc: novobat,
    alt: "Affiche publicitaire NOVOBAT - Construction & Supervision",
    title: "NOVOBAT",
    client: "NOVOBAT Construction",
    category: "CONSTRUCTION",
    details: "Affiche promotionnelle pour entreprise de construction et supervision",
    width: 1000,
    height: 1000,
  },
  {
    src: acBuilding,
    highResSrc: acBuilding,
    alt: "Affiche AC Building Group - Le bâtiment, notre métier",
    title: "AC Building Group",
    client: "AC Building Group",
    category: "CONSTRUCTION",
    details: "Design d'affiche pour services de construction et contrôle qualité",
    width: 1000,
    height: 1200,
  },
  {
    src: menuiserie,
    highResSrc: menuiserie,
    alt: "Affiche Ets la Grâce de Dieu - Menuiserie d'excellence",
    title: "Ets la Grâce de Dieu",
    client: "Menuiserie la Grâce de Dieu",
    category: "ARTISANAT",
    details: "Affiche pour menuiserie - Charpente, toiture, coffrages en bois",
    width: 1000,
    height: 1200,
  },
  {
    src: coutureChic,
    highResSrc: coutureChic,
    alt: "Bannière Couture Chic Chic - Mode africaine",
    title: "Couture Chic Chic",
    client: "Couture Chic Chic",
    category: "MODE",
    details: "Bannière publicitaire pour atelier de couture et location d'événementiel",
    width: 1600,
    height: 800,
  },
  {
    src: kemaSmoke,
    highResSrc: kemaSmoke,
    alt: "Cover musicale Kema Smoke feat Victor Le Colon - Carolina",
    title: "Carolina - Cover Art",
    client: "Kema Smoke",
    category: "MUSIQUE",
    details: "Pochette d'album pour single musical Carolina",
    width: 700,
    height: 700,
  },
  {
    src: netflix,
    highResSrc: netflix,
    alt: "Affiche abonnement Netflix - Tarifs promotionnels",
    title: "Netflix Promo",
    client: "Service d'abonnement",
    category: "DIGITAL",
    details: "Affiche promotionnelle pour service d'abonnement Netflix",
    width: 800,
    height: 630,
  },
  {
    src: netflix2,
    highResSrc: netflix2,
    alt: "Flyer Netflix - Catalogue complet et tarifs",
    title: "Netflix Catalogue",
    client: "Service d'abonnement",
    category: "DIGITAL",
    details: "Flyer détaillé avec tarifs et avantages d'abonnement",
    width: 700,
    height: 1100,
  },
  {
    src: johnPaul,
    highResSrc: johnPaul,
    alt: "Affiche John Paul's Building - Construction de bâtiment",
    title: "John Paul's Building",
    client: "John Paul's Building",
    category: "CONSTRUCTION",
    details: "Affiche pour entreprise de construction, plans architecturaux et rénovation",
    width: 700,
    height: 1100,
  },
];

export const categories = ["TOUS", "CONSTRUCTION", "ARTISANAT", "MODE", "MUSIQUE", "DIGITAL"];

export const getItemsByCategory = (category: string): PortfolioItem[] => {
  if (category === "TOUS" || category === "SELECTED") return portfolioItems;
  return portfolioItems.filter((item) => item.category === category);
};
