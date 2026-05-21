/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'about' | 'contact' | 'blog' | 'univers' | 'product-detail' | 'blog-detail' | 'collection';

export type UniversId = 'papeterie' | 'loisir-creatif' | 'beaux-art' | 'emballage';

export interface Product {
  id: string;
  name: { fr: string; en: string };
  title: { fr: string; en: string };
  description: { fr: string; en: string };
  longDescription: { fr: string; en: string };
  univers: UniversId;
  price: string;
  image: string;
  specs: {
    weight?: string; // e.g., "90g/m²"
    pages?: string; // e.g., "96 pages"
    ruling?: string; // e.g., "Seyès (Grands Carreaux)" or "Ligné"
    material?: { fr: string; en: string };
    dimensions?: string;
    origin?: { fr: string; en: string };
  };
  features: { fr: string[]; en: string[] };
  buyLocations: { name: string; type: 'boutique' | 'online'; city?: string; url?: string }[];
}

export interface BlogArticle {
  id: string;
  title: { fr: string; en: string };
  category: { fr: string; en: string };
  date: { fr: string; en: string };
  readingTime: { fr: string; en: string };
  author: string;
  summary: { fr: string; en: string };
  content: { fr: string[]; en: string[] };
  image: string;
}

export interface BrandPartner {
  name: string;
  logoText: string;
  description: { fr: string; en: string };
  founded: string;
}

export const BRANDS: BrandPartner[] = [
  {
    name: "Rhodia",
    logoText: "RHODIA",
    description: {
      fr: "Les célèbres carnets orange et noirs au graphisme épuré et papier vélin exceptionnel.",
      en: "The famous orange-and-black notebooks with minimalist design and exceptional vellum paper."
    },
    founded: "1934"
  },
  {
    name: "G. Lalo",
    logoText: "G. LALO",
    description: {
      fr: "La prestigieuse manufacture parisienne de correspondance pour correspondances d'exception.",
      en: "The prestigious Parisian social stationery maker for exceptional written correspondence."
    },
    founded: "1920"
  },
  {
    name: "J. Herbin",
    logoText: "HERBIN",
    description: {
      fr: "Les plus anciennes encres de cire et d'écriture au monde, favorites de Louis XIV.",
      en: "The oldest wax and writing ink manufacturer in the world, favorite of Louis XIV."
    },
    founded: "1670"
  },
  {
    name: "Maildor",
    logoText: "MAILDOR",
    description: {
      fr: "Les gommettes d'apprentissage, loisirs éducatifs et adhésifs créatifs pour s'amuser.",
      en: "Educational stickers, creative adhesives and craft materials designed for children's play."
    },
    founded: "1980"
  },
  {
    name: "Avenue Mandarine",
    logoText: "AVENUE MANDARINE",
    description: {
      fr: "Jeux ludo-éducatifs et coloriages poétiques au design frais pour éveiller l'esprit créatif.",
      en: "Educational games and poetic coloring assets with fresh aesthetics to inspire young minds."
    },
    founded: "2010"
  },
  {
    name: "Décopatch",
    logoText: "décopatch",
    description: {
      fr: "L'art de la customisation par feuille de papier ultra-fine et vernis-colle de précision.",
      en: "The art of customization with ultra-fine specialty paper rolls and precision adhesive glues."
    },
    founded: "1997"
  }
];

export const PRODUCTS: Product[] = [
  // PAPETERIE
  {
    id: "pap-1",
    name: { fr: "Cahier Classique Piqué Seyès 90g", en: "Classic Seyes Stapled Notebook 90g" },
    title: { fr: "Le fleuron de l'écriture scolaire française", en: "The flagship of French school writing" },
    description: {
      fr: "Le légendaire papier vélin satiné Clairefontaine - incomparablement doux et lisse pour tous types de plumes.",
      en: "The legendary Clairefontaine brushed vellum paper - incomparably smooth and silky for all fountain pens."
    },
    longDescription: {
      fr: "Depuis des générations, le cahier piqué Clairefontaine accompagne les écoliers et écrivains. Son secret réside dans le véritable papier Vélin Clairefontaine 90g/m², fabriqué dans les Vosges avec de l'eau pure d'étang. Ce papier au grain satiné unique évite l'apparition de bavures et d'effets de transparence de l'encre.",
      en: "For generations, the Clairefontaine stapled notebook has accompanied students and writers. Its secret lies in the genuine 90gsm Clairefontaine brushed vellum paper, manufactured in the Vosges mountains using pure river waters. This unique satin finish prevents ink bleeding and feathering."
    },
    univers: "papeterie",
    price: "4.50 €",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "90 g/m²",
      pages: "96 pages",
      ruling: "Seyès (Grands Carreaux français)",
      material: { fr: "Vélin velouté extra-blanc pur chiffon", en: "Extra-white brushed velvet vellum, wood-free" },
      dimensions: "A4 (21 x 29.7 cm)",
      origin: { fr: "Fabriqué à Étival, Vosges, France", en: "Made in Étival, Vosges, France" }
    },
    features: {
      fr: [
        "Glisse parfaite de la plume sans aucune rugosité",
        "Couverture carte pelliculée imperméable et résistante",
        "Marge rouge traditionnelle à gauche",
        "Reliure piquée sans agrafes apparentes coupantes"
      ],
      en: [
        "Perfect fountain-pen flow with zero dragging feedback",
        "Waterproof and durable heavy-weight laminated card cover",
        "Traditional French red margin on the left",
        "Safe saddle-stitched staples that don't snag or scratch"
      ]
    },
    buyLocations: [
      { name: "Le furet du Nord", type: "boutique", city: "Lille" },
      { name: "Papeterie Gibert Joseph", type: "boutique", city: "Paris (Quartier Latin)" },
      { name: "La Couronne du Comte", type: "online", url: "https://www.lacouronneducomte.fr" },
      { name: "Cultura", type: "boutique", city: "Lyon-Bron" },
      { name: "Espace Culturel E.Leclerc", type: "boutique", city: "Bordeaux" }
    ]
  },
  {
    id: "pap-2",
    name: { fr: "Bloc Correspondance 'Triomphe' A4", en: "Triomphe Correspondence Pad A4" },
    title: { fr: "L'élégance de la correspondance épistolaire", en: "The elegance of classical letters" },
    description: {
      fr: "Un vellum d'un blanc absolu et lisse pour transcrire vos plus belles lettres d'amour et d'amitié.",
      en: "Absolute white paper, perfectly smooth to compose your finest letters of love and friendship."
    },
    longDescription: {
      fr: "Créé à l'origine dans les années 1920, le Bloc d'écriture Triomphe symbolise l'Art de Vivre à la française. Utilisé par les ambassades et les amateurs de stylos plumes, ce bloc offre une blancheur noble et une trame d'une finesse incomparable qui sublime l'écriture manuscrite.",
      en: "First created in the 1920s, the Triomphe writing pad epitomizes French epistolary art. Favored by embassies and fountain pen enthusiasts, this pad offers a noble bright white and an incomparably fine fiber structure that elevates calligraphy."
    },
    univers: "papeterie",
    price: "6.90 €",
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "90 g/m²",
      pages: "50 feuillets détachables",
      ruling: "Uni (avec Guide-âne ligné fourni)",
      material: { fr: "Papier vélin velouté ultra-lisse", en: "Ultra-smooth brushed vellum sheet" },
      dimensions: "A4 (21 x 29.7 cm)",
      origin: { fr: "Ateliers Vosgiens, France", en: "Vosges Workshop, France" }
    },
    features: {
      fr: [
        "Comprend un guide-âne ligné amovible pour écrire parfaitement droit",
        "En-tête collé solide pour détacher les feuilles proprement",
        "Support en carton très rigide au dos pour une écriture confortable en voyage"
      ],
      en: [
        "Includes a removable lined backing sheet for straight writing",
        "Strong glued top edge for flawless, tear-free detaching",
        "Heavy-duty cardboard back panel for comfortable writing on the go"
      ]
    },
    buyLocations: [
      { name: "Vasco Le Renard", type: "boutique", city: "Paris 4e (Le Marais)" },
      { name: "Papeterie de l'Opéra", type: "boutique", city: "Marseille" },
      { name: "Pen and Co", type: "online", url: "https://www.penandco.com" }
    ]
  },
  {
    id: "pap-3",
    name: { fr: "Carnet Age Bag 'Météore' à Spirale", en: "Age Bag 'Meteore' Spiral Notebook" },
    title: { fr: "Un look vintage aux graphismes Art Déco", en: "A vintage Art Deco aesthetic revival" },
    description: {
      fr: "Couverture cartonnée kraft pressée à motifs géométriques, idéale pour les explorateurs du quotidien.",
      en: "Pressed kraft cardboard cover decorated with geometric patterns, perfect for daily explorers."
    },
    longDescription: {
      fr: "Inspiré par la riche collection d'archives Clairefontaine, la gamme Météore réintroduit des motifs gravés séculaires. Associant le papier vélin 90g authentique avec une couverture résistante imitant le cuir texturé, ce carnet s'associe idéalement avec des lanières vintage et des encres à pigment.",
      en: "Inspired by Clairefontaine's rich historical archives, the Meteore collection reintroduces century-old engraved pattern shapes. Pairing authentic 90gsm vellum paper with a robust cover mimicking textured leather, this notebook matches perfectly with vintage styles."
    },
    univers: "papeterie",
    price: "8.20 €",
    image: "https://images.unsplash.com/photo-1531346878377-a5ec20888e23?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "90 g/m²",
      pages: "120 pages microperforées",
      ruling: "Petits carreaux (5x5cm)",
      material: { fr: "Papier d'écriture recyclé satiné", en: "Recycled satinized writing paper" },
      dimensions: "A5 (14.8 x 21 cm)",
      origin: { fr: "Fabriqué à l'usine historique d'Étival", en: "Made in the historical Étival Mill" }
    },
    features: {
      fr: [
        "Reliure spirale double lyre métallique pour ouverture à 360°",
        "Feuilles détachables de précision grâce aux micro-perforations",
        "Inspiré des textures de cuir d'archivage des années 1940"
      ],
      en: [
        "Double-wire wirebound spiral for flat 360-degree writing layouts",
        "Detachable pages with crisp micro-perforation lines",
        "Inspired by vintage archival leatherette textures from the 1940s"
      ]
    },
    buyLocations: [
      { name: "Papeterie Michel", type: "boutique", city: "Strasbourg" },
      { name: "Papet' and Crafts", type: "online", url: "https://www.papetandcrafts.fr" }
    ]
  },

  // LOISIRS CRÉATIFS
  {
    id: "loisir-1",
    name: { fr: "Pochette de Papier Origami assorti", en: "Assorted Origami Paper Folder" },
    title: { fr: "Précision de pliage et décors magnifiques", en: "Folding precision and stellar patterns" },
    description: {
      fr: "60 feuilles de papier léger aux imprimés recto/verso exclusifs pour donner vie aux oiseaux, fleurs et contes.",
      en: "60 light sheets with exclusive double-sided patterns to breathe life into origami swans, flowers and poetry."
    },
    longDescription: {
      fr: "Pour l'origami, la régularité et la finesse du papier sont essentielles. Ce paquet Clairefontaine propose des papiers de 70g imprimés recto-verso avec des designs traditionnels français et japonais ainsi que des couleurs unies complémentaires. Idéal pour stimuler l'adresse manuelle chez les enfants et adultes.",
      en: "For origami, consistency and paper fineness are absolute. This Clairefontaine pack delivers 70gsm papers printed double-sided with traditional French and Japanese designs, alongside complementary monochrome hues. Excellent for building patience and motor skills."
    },
    univers: "loisir-creatif",
    price: "5.80 €",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80&origami=true", // fallbacks to paper arts
    specs: {
      weight: "70 g/m²",
      pages: "60 feuilles de pliage",
      ruling: "Uni coloré imprimé",
      material: { fr: "Papier de soie apprêté pour origami", en: "Sized silky origami paper" },
      dimensions: "15 x 15 cm",
      origin: { fr: "Dessiné en France, fabriqué en Alsace", en: "Designed in France, made in Alsace" }
    },
    features: {
      fr: [
        "Pliage impeccable sans blanchissement des arêtes",
        "Assortiment de 30 motifs différents inspirés des Vosges",
        "Sans chlore et garanti agents d'azzurage écologiques"
      ],
      en: [
        "Folds perfectly without cracking or turning white on corners",
        "Curation of 30 different nature-inspired patterns",
        "Acid-free, chlorine-free, and manufactured with ecological dyes"
      ]
    },
    buyLocations: [
      { name: "Rougier & Plé", type: "boutique", city: "Lyon" },
      { name: "Artisans du Livre", type: "boutique", city: "Rennes" },
      { name: "La Boite à Scrap", type: "online", url: "https://www.laboiteascrap.fr" }
    ]
  },
  {
    id: "loisir-2",
    name: { fr: "Papier Pollen Premium - Lot de 50 Cartes", en: "Pollen Premium Paper - 50 Card Pack" },
    title: { fr: "L'art de faire part et d'inviter à la française", en: "The art of sending beautiful invitations" },
    description: {
      fr: "Un magnifique papier teinté dans la masse de 210g pour cartes de mariage, d'anniversaire ou faire-parts prestigieux.",
      en: "Magnificent 210gsm solid-colored card stock for weddings, birthdays or custom announcements."
    },
    longDescription: {
      fr: "La gamme Pollen de Clairefontaine s'impose comme la référence pour l'expression créative. Teinté dans la masse, ce carton ne laisse jamais voir d'intérieur blanc lors de découpes au scalpel. Compatible avec imprimantes à jet d'encre et laser, il supporte aussi parfaitement la calligraphie à l'encre métallique.",
      en: "The Pollen range of Clairefontaine stands out as the ultimate reference for creative writing materials. Color-dyed to the core, these cards never show white edges when cut with craft cutters. Safe for inkjet and laser printers, they also hold calligraphy gracefully."
    },
    univers: "loisir-creatif",
    price: "11.90 €",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "210 g/m²",
      pages: "50 cartes doubles",
      ruling: "Uni à grain léger",
      material: { fr: "Carton bouffant d'art sans acide", en: "Acid-free heavy bulk card stock" },
      dimensions: "13.5 x 13.5 cm (Carré)",
      origin: { fr: "Usine vosgienne certifiée PEFC", en: "Certified eco-friendly Vosges Mill" }
    },
    features: {
      fr: [
        "Teinte uniforme garantie constante de lot en lot",
        "Excellente tenue structurelle lors des pliages complexes",
        "PH neutre pour une conservation centenaire"
      ],
      en: [
        "Perfect solid batch dye uniform from core to surface",
        "Great architectural stiffness for pop-up or layered fold card designs",
        "Neutral pH to preserve your text and colors for decades"
      ]
    },
    buyLocations: [
      { name: "L'Art Exquis", type: "boutique", city: "Nice" },
      { name: "Pollen en Ligne", type: "online", url: "https://www.pollen-papeterie.fr" }
    ]
  },

  // BEAUX-ARTS
  {
    id: "art-1",
    name: { fr: "Bloc Aquarelle 'Fontaine' 300g Grain Fin", en: "Fontaine Watercolor Pad 300g Fine Grain" },
    title: { fr: "Papier 100% coton de qualité patrimoniale", en: "100% fine cotton heritage French paper" },
    description: {
      fr: "Le papier aquarelle ultime d'expression artistique, d'une absorption uniforme sans gondolement.",
      en: "The ultimate watercolor art sheets, designed for uniform water absorption and zero warping."
    },
    longDescription: {
      fr: "Le vellum d'art 'Fontaine' est un pur coton mouliné sur forme ronde traditionnelle frangée. Bénéficiant d'un encollage de pointe à cœur et en surface, il permet les repentirs les plus audacieux (grattage) et restitue la luminescence des pigments d'aquarelle avec une fidélité d'orfèvre.",
      en: "The 'Fontaine' professional watercolor substrate is a pure 100% cotton paper milled on traditional cylinder molds. Sized both at the fiber core and on the surface, it supports heavy scrubbing, lifting and dry-brush methods with museum-grade brilliance."
    },
    univers: "beaux-art",
    price: "24.50 €",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "300 g/m²",
      pages: "20 feuilles collées en tête",
      ruling: "Grain Fin satiné-brut",
      material: { fr: "100% pur chiffon de coton longues fibres", en: "100% long-fiber rag cotton" },
      dimensions: "30 x 40 cm",
      origin: { fr: "Manufacture royale d'art de Schut (Pays-Bas/Clairefontaine)", en: "Schut Royal Art Mill (Clairefontaine Royal Crafts)" }
    },
    features: {
      fr: [
        "Résistance au grattage et au gommage hors du commun",
        "Blancheur naturelle sans azurant artificiel nocif",
        "Texture sensuelle et organique qui accroche la lumière"
      ],
      en: [
        "Unparalleled scratch, rub and eraser resistance",
        "Natural white tone with zero artificial neon chemical brighteners",
        "Beautifully sensory, organic texture that catches pigment pools"
      ]
    },
    buyLocations: [
      { name: "Le Géant des Beaux-Arts", type: "boutique", city: "Paris 11e" },
      { name: "Artisans Associés", type: "boutique", city: "Toulouse" },
      { name: "Le Géant du Pinceau", type: "online", url: "https://www.geant-beaux-arts.fr" }
    ]
  },
  {
    id: "art-2",
    name: { fr: "Pastelmat Block Charbon A4", en: "Pastelmat Block Charcoal A4" },
    title: { fr: "La surface magique pour pastels d'exception", en: "The magic gripping surface for luxury pastels" },
    description: {
      fr: "Un papier d'art à structure de micro-cellulose de bois veloutée qui fixe les couches de pastel sans fixatif.",
      en: "Velvety micro-cellulose wood fiber paper that binds pigment particles without toxic spray fixatives."
    },
    longDescription: {
      fr: "Pastelmat est une véritable révolution pour les artistes pastellistes et dessinateurs. Sa surface de cellulose est douce sous le doigt mais retient tellement le pigment qu'il devient inutile de saturer vos créations de laque protectrice qui assombrit les teintes. Il est possible de multiplier les superpositions de pigments secs sans saturation.",
      en: "Pastelmat represents a major breakthrough for pastel painters and charcoal artists. Its unique woody cellulose texture is smooth to the touch but grips fine powders so deeply that toxic fixative sprays are redundant. Layering colors sits like velvet without sliding."
    },
    univers: "beaux-art",
    price: "18.90 €",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "360 g/m²",
      pages: "12 feuillets séparés par intercalaires cristal",
      ruling: "Uni opaque anthracite et gris",
      material: { fr: "Papier cartonné enduit cellulose de bois", en: "Coated wood-cellulose weighted board" },
      dimensions: "24 x 30 cm",
      origin: { fr: "Fabriqué en France aux ateliers d'art", en: "Made in France in craft studios" }
    },
    features: {
      fr: [
        "Chaque feuille est protégée par un intercalaire cristal protecteur",
        "Idéal pour aquareller ou laver le fond avant d'appliquer les craies",
        "Économise environ 40% de matière par rapport aux papiers abrasifs classiques"
      ],
      en: [
        "Each sheet is protected by a transparent glassine overlay",
        "Supports light watercolor washes before laying heavy dry pastels",
        "Reduces pigment wastage by up to 40% compared to harsh sandpaper sheets"
      ]
    },
    buyLocations: [
      { name: "Boesner France", type: "boutique", city: "Paris (La Villette)" },
      { name: "Le Géant des Beaux-Arts", type: "boutique", city: "Nantes" },
      { name: "L'Ami du Dessin", type: "online", url: "https://www.lamidudessin.fr" }
    ]
  },

  // EMBALLAGES
  {
    id: "emb-1",
    name: { fr: "Papier Kraft Brun Cannelé Vosgien", en: "Ribbed Vosgian Brown Kraft Roll" },
    title: { fr: "La noblesse de la matière brute et résistante", en: "The nobility of raw, robust packing fibers" },
    description: {
      fr: "Un papier kraft épais, 100% naturel d'une solidité légendaire pour colis d'expédition ou pliages écologiques.",
      en: "A robust, 100% natural ribbed kraft paper for premium shipping and natural wrapping aesthetics."
    },
    longDescription: {
      fr: "Le Kraft de Clairefontaine est authentiquement fabriqué en sapin des Vosges par traitement mécanique, sans blanchissement. Il offre de magnifiques cannelures transversales satinées qui caractérisent le papier postal parisien historique. Entièrement biodégradable et compostable, il s'inscrit au cœur de notre développement durable.",
      en: "Clairefontaine's Kraft is genuinely crafted from native Vosges pine forests with zero bleaching chemicals. It exhibits gorgeous parallel glazed stripes typical of historical Parisian wrapping parcels. Fully compostable and sustainable."
    },
    univers: "emballage",
    price: "8.90 €",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "120 g/m²",
      pages: "Rouleau de 10 mètres de longueur",
      ruling: "Lignage cannelé naturel",
      material: { fr: "100% fibres de bois d'éclaircie non blanchies", en: "100% unbleached pine wood fibers" },
      dimensions: "1 m x 10 m",
      origin: { fr: "Papeteries des Vosges, France", en: "Vosges Paper Mills, France" }
    },
    features: {
      fr: [
        "Résistance extrême à la déchirure lors de la tension d'arrimage",
        "Idéal pour l'emballage postal chic ou le dessin d'esquisse à la craie blanche",
        "Reconnu pour son absence d'odeur chimique"
      ],
      en: [
        "Extreme tensile strength when wrapping heavy crates and boxes",
        "Superb for elegant zero-waste gift wrapping or white chalk drafting",
        "Famous for its organic woodsy feel and lack of synthetic odors"
      ]
    },
    buyLocations: [
      { name: "Buro+ France", type: "boutique", city: "Nancy" },
      { name: "Vosges Emballages", type: "online", url: "https://www.vosges-emballage.com" }
    ]
  },
  {
    id: "emb-2",
    name: { fr: "Papier Cadeau Excellence 'Or Arabesque'", en: "Excellence Gift Wrap 'Gold Arabesque'" },
    title: { fr: "La parure d'un présent impérial et éclatant", en: "The presentation of a royal, glowing gift" },
    description: {
      fr: "Papier couché velouté orné d'estampages métalliques or à chaud pour des emballages cadeaux prestigieux.",
      en: "Brushed coated paper showcasing gold hot foil stamps, elevating your gifts to a piece of jewelry."
    },
    longDescription: {
      fr: "La collection Excellence transforme chaque anniversaire et fêtes de fin d'année en expérience théâtrale. Ce papier couché satin épais arbore des arabesques en or scintillant d'une précision microscopique. Il ne froisse pas, conserve des plis très tendus et offre un reflet soyeux sous les lumières.",
      en: "The Excellence selection elevates giftgiving into a classical theatrical reveal. This heavy satined paper displays finely details gold foil prints. It is non-creasing, maintains sharp structural folds and catches candlelights delightfully."
    },
    univers: "emballage",
    price: "15.00 €",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
    specs: {
      weight: "80 g/m²",
      pages: "Rouleau de 5 mètres",
      ruling: "Uni imprimé motifs or",
      material: { fr: "Papier couché calandré satiné, dorure à chaud", en: "Glazed super-calendered paper, hot foil printing" },
      dimensions: "0.70 m x 5 m",
      origin: { fr: "Ateliers Graphiques de l'Est, France", en: "Est Graphic Studio, France" }
    },
    features: {
      fr: [
        "Véritable dorure métallique brillante qui ne s'effrite pas",
        "Toucher sensuel soyeux extrêmement plaisant au toucher",
        "Coupe facile avec ciseaux glissants"
      ],
      en: [
        "High-fidelity metal-bonded gold leaf printing that doesn't flake",
        "Unbelievably silky sensation when feeling and unfolding",
        "Safe and smooth gliding scissors cutting response"
      ]
    },
    buyLocations: [
      { name: "Papeterie de Lyon", type: "boutique", city: "Lyon 2e" },
      { name: "Cadeaux Sacrés", type: "boutique", city: "Paris (Montmartre)" },
      { name: "Ma boîte de Ciment", type: "online", url: "https://www.maboitedeciment.com" }
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: {
      fr: "1858-2026 : Dans les secrets des moulins vosgiens d'Étival-Clairefontaine",
      en: "1858-2026: An immersive tour inside the historical Vosgian paper mills"
    },
    category: { fr: "Histoire & Patrimoine", en: "History & Heritage" },
    date: { fr: "15 mai 2026", en: "May 15, 2026" },
    readingTime: { fr: "6 min de lecture", en: "6 min read" },
    author: "Jean-Louis de Clairefontaine",
    summary: {
      fr: "Découvrez comment un modeste moulin à eau fondé au XIXe siècle dans les Vosges est devenu la référence mondiale de l'élégance papier.",
      en: "Discover how a modest watermill founded in the 19th century in the Vosges became the world reference for stationery refinement."
    },
    content: {
      fr: [
        "L'histoire commence au cœur des Vosges, là où les eaux douces de la Meurthe percent les forêts de sapins denses. En 1858, Jean-Baptiste Bichelberger décide d'installer sa papeterie sur le site d'un ancien moulin de l'abbaye d'Étival, favorisé par une pureté d'eau minérale idéale pour blanchir le lin.",
        "Grâce au chemin de fer en plein essor, Clairefontaine commence à produire des enveloppes, puis des cahiers écoliers piqués d'une qualité révolutionnaire pour l'époque. Son fameux papier 'vélin' se démarque par une douceur infinie au toucher, sans rugosités de surface.",
        "Aujourd'hui, l'usine d'Étival-Clairefontaine fonctionne toujours avec les valeurs artisanales d'origine, mariées aux exigences écologiques les plus poussées de notre siècle : recyclage de 98% des eaux de procédés, autoproduction hydroélectrique et forêts gérées durablement."
      ],
      en: [
        "The story unfolds deep inside the Vosges mountains, where the soft, limestone-free waters of the Meurthe river run through thick pine woods. In 1858, Jean-Baptiste Bichelberger established his paper plant upon the grounds of an ancient abbey mill in Étival, relying on water purity to bleach raw fibers.",
        "Fueled by the fast-expanding French railway system, Clairefontaine launched highly refined postal envelopes, followed by master-stitched student notebooks of revolutionary quality for that era. The 'brushed vellum' sheet quickly became legendary for its absolute silkiness.",
        "Today, the historical Étival-Clairefontaine mill still thrives on original artisanal values, combined with cutting-edge ecological policies: 98% water recycling, river turbine power and fully sustainable woodland supply sources."
      ]
    },
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "art-2",
    title: {
      fr: "L'art de la calligraphie à la plume : Choisir son papier sans commettre d'erreur",
      en: "The master art of fountain pen calligraphy: Choosing paper without errors"
    },
    category: { fr: "Art de l'Écriture", en: "Writing Crafts" },
    date: { fr: "3 avril 2026", en: "April 3, 2026" },
    readingTime: { fr: "4 min de lecture", en: "4 min read" },
    author: "Nathalie Bernier (Maître Calligraphe)",
    summary: {
      fr: "Pourquoi tant de plumes 'grattent' ou bavent ? Comprendre la fabrication du Vélin satiné 90g pour libérer votre geste.",
      en: "Why do so many drawing tips scratch or bleed? Unveil the micro-craft of 90gsm brushed vellum to let your ink flow."
    },
    content: {
      fr: [
        "Tous les papiers ne naissent pas égaux devant l'encre. Un papier trop absorbant comme le papier journal va déclencher l'effet dit de 'fougering' (l'encre s'étend en petites radicelles). À l'inverse, un papier trop satiné artificiellement empêchera l'encre de sécher à l'air libre, causant des taches.",
        "Le secret de l'écriture sans bavure se trouve dans le vélin velouté Clairefontaine. Grâce à une calandreuse d'époque ajustée au millième, les fibres de papeterie sont repassées très doucement pour sceller la surface tout en préservant des cavités microscopiques idéales pour retenir l'encre fluide.",
        "Mon conseil de calligraphe : Utilisez une encre pigmentée de chez J. Herbin (la Jacques Herbin 1670 aux paillettes dorées, disponible section univers) sur un bloc d'écriture Triomphe. L'association révélera des dégradés irisés époustouflants."
      ],
      en: [
        "Not all papers are made equal under the pen. A highly porous paper triggers immediate feathering (the ink bleeds along microscopic channels). On the other hand, non-absorptive synthetic papers cause letters to pool and smudge forever.",
        "The secret to feather-free calligraphy lies in the Clairefontaine brushed vellum. Calendered rollers press the sheets with micrometric accuracy to flatten outer fibers while protecting micro-pores that absorb liquid inks naturally.",
        "My professional calligraphy tip: Marry an iridescent metallic ink from J. Herbin (like the Jacques Herbin 1670 Gold Dust, available in our store) with our Triomphe writing block. The ink pools form glistening variations that will take your breath away."
      ]
    },
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "art-3",
    title: {
      fr: "Atelier Créatif : 3 pliages d'origami fleuris pour célébrer l'arrivée du printemps",
      en: "Creative Studio: 3 flowery origami shapes to celebrate springtime"
    },
    category: { fr: "Loisirs Créatifs", en: "Artisanal Crafts" },
    date: { fr: "21 mars 2026", en: "March 21, 2026" },
    readingTime: { fr: "5 min de lecture", en: "5 min read" },
    author: "Gabrielle Marceau",
    summary: {
      fr: "Éveillez vos après-midi pluvieuses en pliant des cerisiers en fleurs et tulipes délicates grâce à nos kits de papier Pollen.",
      en: "Brighten your rainy afternoons by folding blossoming cherry trees and delicate tulips with origami selections."
    },
    content: {
      fr: [
        "Le pliage de papier, ou Origami, est une méditation tactile universelle originaire d'Asie qui a conquis les salons français au XIXe siècle. Il n'y a nul besoin d'outils compliqués, un seul carré de papier suffit à modeler le monde.",
        "Pour commencer, la régularité géométrique doit être irréprochable. Un carré mal coupé d'un seul millimètre décalera tous vos plis finals de plusieurs centimètres. Les pochettes origami de Clairefontaine sont taillées par massicot laser automatisé pour garantir une équerrage de 100%.",
        "Dans cet article, suivez notre guide pas-à-pas illustré en vidéo pour façonner la Rose d'Angers clou du spectacle, une superbe création florale qui agrémentera vos tables d'invités ou vos lettres manuscrites de saison."
      ],
      en: [
        "Paper folding, or Origami, is a universal tactile meditation originating from Asia that captivated French salons in the 19th century. No special utility tools are required, a single sheet creates a miniature universe.",
        "To start, geometric accuracy must be spotless. A square sheet trimmed askew by just one millimeter will derail complex folds by centimeters. Clairefontaine origami booklets are cut with automated laser cutters to ensure absolute 90-degree square bounds.",
        "In this guide, follow our step-by-step video outline to roll the Rose of Angers - our centerpiece blossom design that elegantly complements dinner cards or spring letters."
      ]
    },
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80&origami=2"
  }
];

export const TIMELINE_EVENTS = [
  {
    year: "1858",
    title: { fr: "Création des Papeteries à Étival", en: "Foundation of Étival Paper Mills" },
    description: {
      fr: "Jean-Baptiste Bichelberger fonde l'entreprise, profitant des eaux cristallines de la Meurthe.",
      en: "Jean-Baptiste Bichelberger founds the mills, utilizing the crystal-clear waters of the Meurthe river."
    }
  },
  {
    year: "1890",
    title: { fr: "Première production d'enveloppes", en: "First Envelope Production Line" },
    description: {
      fr: "Clairefontaine diversifie son offre industrielle en assemblant des enveloppes gommées brevetées.",
      en: "Clairefontaine diversifies its production line by fabricating patented gummed mailing envelopes."
    }
  },
  {
    year: "1950",
    title: { fr: "L'avènement du Cahier Piqué Vélin", en: "The Birth of the Brushed Vellum Notebook" },
    description: {
      fr: "Lancement des cahiers cultes à couverture vernie d'un bleu royal, compagnon indispensable de l'écolier.",
      en: "Introduction of iconic notebooks with smooth covers in Royal Blue, becoming every student's companion."
    }
  },
  {
    year: "1990",
    title: { fr: "Arrivée de Rhodia dans le Groupe", en: "Rhodia Joins the Group" },
    description: {
      fr: "Rapprochement avec la célèbre marque lyonnaise des carnets agrafés orange à motif de deux sapins.",
      en: "The legendary Lyon-based manufacturer of orange stapled and grid pads joins the Clairefontaine family."
    }
  },
  {
    year: "1997",
    title: { fr: "Intégration de G. Lalo & J. Herbin", en: "G. Lalo & J. Herbin Integration" },
    description: {
      fr: "Le groupe devient le gardien des plus vieilles encres du monde (1670) et de la papeterie d'art parisienne.",
      en: "The group becomes the custodian of the oldest inks (1670) and Paris's premier letter writing houses."
    }
  },
  {
    year: "2010",
    title: { fr: "Coloriages avec Avenue Mandarine", en: "Avenue Mandarine Partnership" },
    description: {
      fr: "Développement d'une collection poétique ludo-éducative pour l'éveil artistique des jeunes enfants.",
      en: "Development of a highly poetic, imaginative collection for early childhood art educational play."
    }
  },
  {
    year: "2026",
    title: { fr: "L'art d'écrire réinventé pour le XXIe siècle", en: "Redefining Writing for the 21st Century" },
    description: {
      fr: "Éco-responsable et résolument ancrée dans le beau geste, la manufacture célèbre le papier éternel.",
      en: "Eco-responsible and deeply committed to writing beauty, the manufacture celebrates eternal paper arts."
    }
  }
];

export const TRANSLATIONS = {
  FR: {
    siteTitle: "Clairefontaine",
    siteSub: "Depuis 1858 — Le compagnon de la plume",
    home: "Accueil",
    about: "Histoire & Savoir-faire",
    contact: "Écrivez-nous",
    blog: "Blog",
    univers: "Nos Univers",
    searchPlaceholder: "Rechercher un produit, un savoir-faire...",
    language: "Langue",
    allProducts: "Tous nos produits",
    aboutShort: "La douceur de notre vellum satiné 90g, confectionné dans les Vosges, fait de chaque mot écrit à la plume une caresse. Un héritage français vivant.",
    discoverOurUniverses: "Explorez nos Univers Créatifs",
    latestArticles: "Le Blog & Récits Créatifs",
    seeArticle: "Lire l'article",
    ourBrands: "Les Manufactures du Groupe Exacompta Clairefontaine",
    viewProducts: "Découvrir la collection",
    specifications: "Fiche Technique",
    whereToBuy: "Où trouver nos produits ?",
    buyNowOnline: "Acheter en ligne sur l'e-boutique agréée",
    findInStore: "Disponible dans ces papeteries de quartier",
    featuresTitle: "Pourquoi vous allez l'aimer",
    backToUnivers: "Retour à l'univers",
    contactTitle: "Écrire une lettre à la Manufacture",
    contactSubtitle: "Comme au XIXe siècle, prenez votre plus belle plume pour nous écrire. Nous vous répondrons avec la même dévotion épistolaire.",
    contactFormName: "Votre Nom",
    contactFormEmail: "Adresse électronique",
    contactFormSubject: "Objet du pli postal",
    contactFormInk: "Couleur d'encre préférée",
    contactFormMessage: "Votre message manuscrit",
    contactFormSubmit: "Sceller le pli et envoyer",
    contactFormSuccess: "Votre pli thermal a été cacheté à la cire et expédié vers notre manufacture d'Étival-Clairefontaine !",
    searchTitle: "Résultats pour",
    searchNoResult: "Aucun trésor trouvé pour cette recherche. Essayez 'vélin', 'origami' ou 'aquarelle'.",
    heroTitle: "L'Art et la Douceur du Papier Français",
    heroDesc: "Depuis 1858, au pied des collines vosgiennes, Clairefontaine fabrique un papier satiné unique au monde. Pour les récits d'écoliers, les esquisses de maîtres, les correspondances amoureuses et les pliages royaux, trouvez le papier de vos émotions.",
    heroCta: "Parcourir la Collection",
    heroArtisticBadge: "— Savoir-Faire Français Ancestral",
    miniAboutTitle: "Le Gardien du Beau Geste",
    miniAboutDesc1: "Au cœur de notre papeterie d'Étival, l'eau pure rencontre des fibres sélectionnées et un polissage lent appelé 'calandrage à l'ancienne'. C'est ce rituel minutieux qui dote notre papier Vélin 90g de son toucher satiné légendaire.",
    miniAboutDesc2: "Choisir Clairefontaine, c'est perpétuer le toucher irremplaçable d'une glisse parfaite de l'encre, soutenir des forêts vosgiennes gérées au un pour un, et célébrer l'artisanat français d'exception.",
    papeterieTitle: "Papeterie & Écriture",
    papeterieDesc: "Blocs de correspondance, cahiers Seyès mythiques et carnets reliés cuir pour immortaliser chaque pensée.",
    loisirTitle: "Loisirs Créatifs",
    loisirDesc: "Origami millimétré, cartes d'art de la gamme Pollen et papiers Décopatch pour parer vos objets de lumière.",
    beauxArtTitle: "Beaux-Arts",
    beauxArtDesc: "Des papiers aquarelle pur coton Fontaine aux textures Pastelmat qui retiennent le pastel comme du velours.",
    emballageTitle: "Emballage d'Exception",
    emballageDesc: "Papiers krafts cannelés forestiers Vosgiens et rouleaux cadeaux Excellence sertis de dorures à chaud.",
    allUniversesSectionTitle: "Quatre Univers Inspirés d'un Geste",
    timelineTitle: "Une Histoire d'Écriture",
    timelineSubtitle: "Traversez les âges et les décennies qui ont forgé la réputation de douceur et de noblesse de nos manufactures du papier."
  },
  EN: {
    siteTitle: "Clairefontaine",
    siteSub: "Since 1858 — The fountain pen's companion",
    home: "Home",
    about: "History & Craftsmanship",
    contact: "Write Us",
    blog: "Blog",
    univers: "Our Worlds",
    searchPlaceholder: "Search for a product, a craft...",
    language: "Language",
    allProducts: "All our products",
    aboutShort: "The absolute softness of our 90g satined vellum paper, handmade in the Vosges, turns every ink stroke into a caress. A living French heritage.",
    discoverOurUniverses: "Explore our Creative Universes",
    latestArticles: "The Blog & Creative Stories",
    seeArticle: "Read Article",
    ourBrands: "Exacompta Clairefontaine Group Manufactures",
    viewProducts: "Discover Collection",
    specifications: "Specifications",
    whereToBuy: "Where to find our collection ?",
    buyNowOnline: "Buy online via our approved e-shop",
    findInStore: "Available in these local stationery shops",
    featuresTitle: "Why you will love it",
    backToUnivers: "Back to collection",
    contactTitle: "Draft a Letter to the Manufacture",
    contactSubtitle: "Just like in the 19th century, pick up your finest nib to write to us. We will answer with the same letter-writing devotion.",
    contactFormName: "Your Name",
    contactFormEmail: "Email address",
    contactFormSubject: "Subject of your letter",
    contactFormInk: "Preferred ink color",
    contactFormMessage: "Your handwritten letter",
    contactFormSubmit: "Wax-seal and send mail",
    contactFormSuccess: "Your letter has been wax-sealed and dispatched to our historical Etival-Clairefontaine mill!",
    searchTitle: "Results for",
    searchNoResult: "No paper treasures found for this search. Try searching 'vellum', 'origami' or 'watercolor'.",
    heroTitle: "The Art and Softness of French Paper",
    heroDesc: "Since 1858, at the foothills of the Vosges mountains, Clairefontaine has been crafting a satin finish paper unique in the world. For young scholars, master sketchers, love letters and royal origami shapes, discover the paper of your emotions.",
    heroCta: "Explore our Collections",
    heroArtisticBadge: "— Traditional French Heritage",
    miniAboutTitle: "The Guardian of Elegant Script",
    miniAboutDesc1: "In the heart of our Étival factory, pure river water meets premium raw fibers under the slow polish of vintage calender rollers. This careful ritual gives our 90gsm Vellum paper its legendary velvet finish.",
    miniAboutDesc2: "Choosing Clairefontaine means magnifying the irreplaceable pleasure of flawless pen glides, supporting Vosgian woodlands cared for sustainably, and celebrating French handcraft excellence.",
    papeterieTitle: "Stationery & Writing",
    papeterieDesc: "Elegantly finished social pads, legendary school blocks and fine grain notebooks to hold your thoughts.",
    loisirTitle: "Arts & Crafts",
    loisirDesc: "Precision-cut origami sheets, Pollen colored heavy card stocks and Decopatch paper to wrap light around crafts.",
    beauxArtTitle: "Fine Arts",
    beauxArtDesc: "From 100% pure cotton Fontaine watercolor panels to Pastelmat charts that secure dry pastels like velvet overlays.",
    emballageTitle: "Royal Packaging",
    emballageDesc: "Ribbed organic Kraft wood sheets and Excellence gold hot-foiled gift wraps for precious hand giving moments.",
    allUniversesSectionTitle: "Four Worlds Born From a Single Beautiful Gesture",
    timelineTitle: "A Century-Long Story of Hand Writing",
    timelineSubtitle: "Walk through the years and decades that forged the legacy of premium paper and arts mills across France."
  }
};
