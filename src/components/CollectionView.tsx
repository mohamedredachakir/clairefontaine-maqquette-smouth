/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  BookOpen,
  ChevronRight,
  ArrowLeft,
  Search,
  Package,
} from 'lucide-react';
import { Product, PRODUCTS, TRANSLATIONS, PageId } from '../types';

interface Collection {
  id: string;
  name: { fr: string; en: string };
  tagline: { fr: string; en: string };
  description: { fr: string; en: string };
  image: string;
  bannerColor: string;
}

const DEFAULT_COLLECTIONS: Collection[] = [
  {
    id: "col-meteore",
    name: { fr: "Collection Météore", en: "Meteore Collection" },
    tagline: { fr: "L'éclat céleste des Vosges et motifs Art Déco", en: "Celestial brilliance of the Vosges & Art Deco patterns" },
    description: {
      fr: "Inspirée par la riche collection d'archives Clairefontaine, la gamme Météore réintroduit des motifs gravés séculaires. Associant le papier vélin 90g authentique avec une couverture résistante imitant le cuir pressé.",
      en: "Inspired by Clairefontaine's rich historical archives, the Meteore collection reintroduces century-old engraved pattern shapes. Pairing authentic 90gsm vellum paper with a robust cover mimicking textured leather."
    },
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    bannerColor: "bg-[#1A368E]"
  },
  {
    id: "col-neodeco",
    name: { fr: "Collection Néo Déco", en: "Neo Deco Collection" },
    tagline: { fr: "L'élégance géométrique et dorures à chaud", en: "Geometric elegance & luxury hot gold foils" },
    description: {
      fr: "Une collection combinant l'esthétique Art Déco avec de sublimes finitions en dorures à chaud. Chaque couverture est imprimée avec soin sur papier carte lustré pour un éclat miroitant sous la lumière.",
      en: "A beautiful collection marrying Art Deco aesthetics with hot-foiled golden accents. Every cover is printed with utmost precision on premium glossy boards for unmatched reflective shimmer."
    },
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
    bannerColor: "bg-[#A38654]"
  },
  {
    id: "col-beauxarts",
    name: { fr: "Collection Manufacture Beaux-Arts", en: "Fine Arts Manufacture Collection" },
    tagline: { fr: "L'excellence des papiers d'artistes Fontaine", en: "The peak performance of Fontaine fine art panels" },
    description: {
      fr: "Papiers d'exception 100% coton, grain torchon ou grain fin, plébiscités par les peintres du monde entier depuis des générations pour leur absorption parfaite et résistance au repentir.",
      en: "Exceptional 100% pure cotton paper blocks, either rough or fine velvet grain. Selected by legendary watercolorists world-wide for perfect water absorption and outstanding erasability."
    },
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    bannerColor: "bg-[#7A2A60]"
  },
  {
    id: "col-pollen",
    name: { fr: "Collection Pollen de Correspondance", en: "Pollen Social Stationery Collection" },
    tagline: { fr: "Faites fleurir vos plus belles émotions épistolaires", en: "Let your finest letter correspondence bloom beautifully" },
    description: {
      fr: "Une gamme colorée et irréprochable de cartes, enveloppes et papiers de création pour envoyer des pliages poétiques, des faire-part de mariage ou des invitations royales.",
      en: "A vibrant and comprehensive range of creative cards, envelopes and papers designed to host poetic messages, high-end wedding invitations or royal greetings."
    },
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    bannerColor: "bg-[#27AE60]"
  }
];

// Rich custom collection products database
const COLLECTION_PRODUCTS_DATABASE: Record<string, Product[]> = {
  "col-meteore": [
    {
      id: "met-1",
      name: { fr: "Carnet de Rêves Météore", en: "Meteore Dream Journal" },
      title: { fr: "L'éclat céleste des Vosges et motifs dorés", en: "Celestial Vosges shine with gold accents" },
      description: {
        fr: "Papier vélin velouté 90g authentique avec une couverture résistante imitant le cuir et imprimée de constellations d'argent.",
        en: "Authentic 90gsm brushed vellum sheets. Features a highly-durable deep blue leatherette cover decorated with silver celestial matrices."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "11.50 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "120 pages",
        ruling: "Ligné",
        material: { fr: "Papier vélin satiné", en: "Satin brushed vellum" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Glisse d'exception", "Reliure cousue"], en: ["Excellent flow", "Stitched binding"] },
      buyLocations: []
    },
    {
      id: "met-2",
      name: { fr: "Cahier d'Étoiles Seyès", en: "Meteore Seyes Grid Notebook" },
      title: { fr: "Grands carreaux français traditionnels", en: "Seyes classic grids for French calligraphy" },
      description: {
        fr: "Format A4+ parfait pour l'écriture fluide et l'apprentissage de belles lettres sans transpiration.",
        en: "A4+ format perfect for fluid handwriting and classic penmanship practice with zero ink bleeds."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "8.90 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "96 pages",
        ruling: "Seyès",
        material: { fr: "Papier vélin velouté", en: "Brushed vellum" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Séchage rapide", "Double spirale"], en: ["Fast drying", "Double wirebound"] },
      buyLocations: []
    },
    {
      id: "met-3",
      name: { fr: "Bloc-Notes Céleste A5", en: "Meteore Celestial A5 Notepad" },
      title: { fr: "Format compact d'écriture rapide", en: "Compact format optimized for rapid thoughts" },
      description: {
        fr: "Pratique pour prendre des notes à la volée. Feuilles détachables micro-perforées douces comme de la soie.",
        en: "Handy for taking quick notes. Features silk-smooth detachable micro-perforated pages."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "5.20 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "80 pages",
        ruling: "Petits carreaux",
        material: { fr: "Vélin velouté sans acide", en: "Acid-free brushed vellum" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Dos cartonné rigide", "Feuilles détachables"], en: ["Rigid backboard", "Detachable pages"] },
      buyLocations: []
    },
    {
      id: "met-4",
      name: { fr: "Set de Correspondance Constellation", en: "Meteore Constellation Letter Set" },
      title: { fr: "Vos courriers sous de meilleurs auspices", en: "Give your paper letters celestial brilliance" },
      description: {
        fr: "Comprend 20 cartes satinées blanches et 25 enveloppes au bleu de nuit profond ornées d'étoiles filantes argentées.",
        en: "Includes 20 premium smooth white sheets with 25 dark navy sealable envelopes carrying silver celestial lines."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "14.90 €",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "20 parures",
        ruling: "Uni",
        material: { fr: "Pollen haut de gamme", en: "High-grade luxury Pollen board" },
        origin: { fr: "Manufacture vosgienne d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Enveloppes autocollantes", "Gaufrage délicat"], en: ["Self-seal envelopes", "Delicate elegant emboss"] },
      buyLocations: []
    },
    {
      id: "met-5",
      name: { fr: "Agenda Astronomique Annuel", en: "Meteore Annual Astral Planner" },
      title: { fr: "Planifiez au rythme des saisons vosgiennes", en: "Plan your schedule mapped to astronomical seasons" },
      description: {
        fr: "Une double page par semaine pour s'accorder un espace de pensée serein et une organisation infaillible.",
        en: "Generous layout with a double page per week, giving ample room to arrange busy schedules gracefully."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "19.50 €",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "160 pages",
        ruling: "Agenda de poche",
        material: { fr: "Vélin de luxe filigrané", en: "Watermarked prestige vellum" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Mills, France" }
      },
      features: { fr: ["Marque-page ruban satin", "Reliure intemporelle"], en: ["Satin ribbon marker", "Timeless bookbinding"] },
      buyLocations: []
    },
    {
      id: "met-6",
      name: { fr: "Carnet Nomade de Voyage Météore", en: "Meteore Nomad Voyage Notebook" },
      title: { fr: "Lanière en cuir & reliure rustique", en: "Classic leather strap and adventurous binding" },
      description: {
        fr: "Idéal pour capturer des croquis ou récits de bivouac. Résiste parfaitement aux voyages prolongés.",
        en: "Designed for travelers to write down notes and sketches. Resists wear during physical exploration."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "12.80 €",
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "100 g/m²",
        pages: "80 pages",
        ruling: "Uni naturel",
        material: { fr: "Papier bouffant ivoire", en: "Natural warm ivory bulky paper" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Fermeture lanière cuir", "Couverture rigide"], en: ["Leather wrap closure", "Rigid heavy cover"] },
      buyLocations: []
    },
    {
      id: "met-7",
      name: { fr: "Farde à Rabats Univers d'Or", en: "Meteore Golden Universe Folder" },
      title: { fr: "Protégez vos correspondances royales", en: "Protect your correspondence and sheets elegantly" },
      description: {
        fr: "Chemise cartonnée robuste avec des arabesques d'étoiles dorées. Fermeture solide par élastiques coordonnés.",
        en: "Durable card folder embellished with golden stars. Solid closure using matched elastic bands."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "4.50 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "350 g/m²",
        pages: "1 grand compartiment",
        ruling: "Pliable",
        material: { fr: "Carte lustrée teintée dans la masse", en: "Bulk dyed lustred premium card" },
        origin: { fr: "Manufacture d'Étival", en: "Étival-Clairefontaine historic factory" }
      },
      features: { fr: ["Elastiques haute tension", "3 rabats de sécurité"], en: ["High tension elastics", "3 security flaps"] },
      buyLocations: []
    },
    {
      id: "met-8",
      name: { fr: "Répertoire Adresse Météore", en: "Meteore Alphabetical Directory" },
      title: { fr: "Gardez la trace de vos proches", en: "Keep track of your loved ones physically" },
      description: {
        fr: "Un répertoire à onglets plastifiés découpés pour noter adresses, esprits de rencontres et poèmes épistolaires.",
        en: "An elegant address book incorporating alphabet tabs to organize contacts, notes and messages beautifully."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "7.20 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "120 pages",
        ruling: "Ligné à répertoire",
        material: { fr: "Papier vélin satiné extra-blanc", en: "Prestige bright vellum paper" },
        origin: { fr: "Étival-Clairefontaine, France", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Plastification des intercalaires", "Couverture texturée"], en: ["Reinforced indexed tabs", "Textured card cover"] },
      buyLocations: []
    }
  ],
  "col-neodeco": [
    {
      id: "neo-1",
      name: { fr: "Cahier Néo Déco Motif Palmettes", en: "Neo Deco Palm Pattern Book" },
      title: { fr: "L'apogée de l'écriture géométrique", en: "The golden age of geometric writing" },
      description: {
        fr: "Feuilles reliées cousues à la main. Couverture ornée de dorures à chaud séculaires au motif de palmes antiques.",
        en: "Smyth sewn hand bound pages. Covers feature majestic warm gold foil impressions mimicking classic palm shapes."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "8.90 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "96 pages",
        ruling: "Ligné avec marge",
        material: { fr: "Papier vélin satiné", en: "Satin brushed vellum" },
        origin: { fr: "Sélection ateliers vosgiens", en: "Vosges specialized ateliers" }
      },
      features: { fr: ["Coins arrondis", "Dorure à chaud"], en: ["Rounded corners", "Hot foil stamping"] },
      buyLocations: []
    },
    {
      id: "neo-2",
      name: { fr: "Carnet Émeraude & Or Imperial", en: "Neo Deco Emerald Royal Notebook" },
      title: { fr: "Une palette impériale pour vos récits", en: "An imperial majestic palette for your thoughts" },
      description: {
        fr: "Couverture vert émeraude profond entrelacée de lianes géométriques dorées du plus bel effet.",
        en: "Deep emerald green cover layered with rich interlocking golden matrices of outstanding visual depth."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "12.50 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "120 pages",
        ruling: "Ligné",
        material: { fr: "Papier vélin ultra-doux", en: "Ultra-soft brushed vellum" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Tranche dorée", "Couverture rembordée"], en: ["Gilded paper edges", "Wrapped hard cover"] },
      buyLocations: []
    },
    {
      id: "neo-3",
      name: { fr: "Bloc de Table Néo Déco Rubis", en: "Neo Deco Crimson Desk Pad" },
      title: { fr: "Faites scintiller vos notes de bureau", en: "Let your desk thoughts shimmer beautifully" },
      description: {
        fr: "Idéal sur un bureau de prestige. Encre glissant comme un songe sur les feuilles d'une blancheur incomparable.",
        en: "An outstanding accessory on any wooden executive table. Ink travels with silky comfort."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "6.50 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "60 feuilles détachables",
        ruling: "Uni",
        material: { fr: "Papier à fort grammage", en: "Heavy stock luxury paper" },
        origin: { fr: "Manufacture d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Encollage en tête", "Feuilles lisses"], en: ["Top-bound glue edge", "Satin smooth paper"] },
      buyLocations: []
    },
    {
      id: "neo-4",
      name: { fr: "Classeur d'Archives Prestige Néo Déco", en: "Neo Deco Archive Folder Binder" },
      title: { fr: "Le raffinement suprême du classement", en: "Supreme refinement of historical files" },
      description: {
        fr: "Un classeur à levier robuste aux motifs géométriques rappelant les grandes heures du style paquebot.",
        en: "A robust lever arch file detailed with art deco geometries mimicking golden streamline-era cruise liner panels."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "14.00 €",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "Cardboard 2mm",
        pages: "Capacité 500 feuilles",
        ruling: "Classeur",
        material: { fr: "Carton certifié PEFC", en: "PEFC Certified dense board" },
        origin: { fr: "Ateliers vosgiens historiques", en: "Historic Vosges workshops" }
      },
      features: { fr: ["Mécanisme levier haute précision", "Renforts métalliques"], en: ["High-precision lever system", "Metal reinforcements"] },
      buyLocations: []
    },
    {
      id: "neo-5",
      name: { fr: "Sous-Main Géométrique Néo Déco", en: "Neo Deco Desk Mat Underlay" },
      title: { fr: "Habillez votre bureau avec prestige", en: "Dress your study table in sheer French luxury" },
      description: {
        fr: "Protège votre plateau tout en offrant un confort de glisse incomparable pour les stylos de calligraphie.",
        en: "Protects your desk surface while providing unmatched physical support for calligraphers and penmen."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "18.20 €",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "750 g/m²",
        pages: "1 pièce protectrice",
        ruling: "Sous-main",
        material: { fr: "Cuir pressé & Dorure", en: "Embossed leatherette with gilding" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Design Office, France" }
      },
      features: { fr: ["Imperméable", "Motif Art Déco"], en: ["Water resistant", "Art Deco luxury lining"] },
      buyLocations: []
    },
    {
      id: "neo-6",
      name: { fr: "Pochette d'Écriture Néo Déco", en: "Neo Deco Envelope Stationery Pad" },
      title: { fr: "Une enveloppe d'art à la hauteur de vos mots", en: "An artistic home for your sincere paragraphs" },
      description: {
        fr: "Contient 10 enveloppes doublées de velours et 10 cartes épaisses ornées d'entrelacs dorés à chaud.",
        en: "Contains 10 velvet-lined correspondence envelopes and 10 coordinates card-stocks with hot golden foil lines."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "4.90 €",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "250 g/m²",
        pages: "10 parures royales",
        ruling: "Uni",
        material: { fr: "Pollen d'art satiné", en: "Prestige satin Pollen paper" },
        origin: { fr: "Manufacture vosgienne d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Doublure en soie", "Arabesques brillantes"], en: ["Silk inner lining", "Bright gold arabesques"] },
      buyLocations: []
    },
    {
      id: "neo-7",
      name: { fr: "Livre d'Or Prestige Néo Déco", en: "Neo Deco Collector Guestbook" },
      title: { fr: "Monuments d'écriture pour les grands moments", en: "Anchor memories of weddings and great receptions" },
      description: {
        fr: "Idéal pour célébrer mariages, anniversaires d'exception ou hébergements de prestige dans les Vosges.",
        en: "Outstanding choice for documenting family milestones, high weddings or prestige guesthouse memories."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "22.00 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "140 pages dorées",
        ruling: "Uni",
        material: { fr: "Papier vélin ivoire épais", en: "Heavy ivory vellum stock" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Mills, France" }
      },
      features: { fr: ["Tranches dorées à l'or fin", "Reliure cousue"], en: ["Genuine gold leaf edges", "Smyth-sewn bookbinding"] },
      buyLocations: []
    },
    {
      id: "neo-8",
      name: { fr: "Art Book Néo Déco Rigide", en: "Neo Deco Bound Hardcover Memoir" },
      title: { fr: "La forteresse de vos illustrations de vie", en: "The strong fortress of your sketches and stories" },
      description: {
        fr: "Couverture cartonnée rigide indéformable rembordée avec du papier carte de création gaufré d'or.",
        en: "Virtually warp-free dense hardcover styled with high-end designer sheets, hot foiled with antique geometries."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "15.80 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "140 g/m²",
        pages: "96 feuilles blanches",
        ruling: "Uni",
        material: { fr: "Papier dessin fin", en: "Fine grade sketch paper" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Couverture indéformable", "Idéal pastel et plume"], en: ["Warp-proof structure", "Great for graphite & ink"] },
      buyLocations: []
    }
  ],
  "col-beauxarts": [
    {
      id: "beaux-1",
      name: { fr: "Bloc Aquarelle Fontaine Torchon", en: "Fontaine Rough Grain Watercolor Pad" },
      title: { fr: "Plébiscité par les maîtres aquarellistes", en: "Highly praised by watercolor maestros" },
      description: {
        fr: "Papier 100% coton de qualité archive sans aucun acide ou azurant optique, idéal pour l'étude exigeante.",
        en: "100% pure cotton sheets of archive grade. Acid free with zero chemical color enhancers."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "18.90 €",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "300 g/m²",
        pages: "20 feuilles encollées 4 côtés",
        ruling: "Grain Torchon",
        material: { fr: "Chiffons 100% coton pur", en: "100% pure rags of cotton fibers" },
        origin: { fr: "Sélection d'Étival-Clairefontaine", en: "Étival Fine Art Mills, France" }
      },
      features: { fr: ["Résistant à l'eau", "Zéro repentir limitant"], en: ["Extreme water absorption", "Outstanding scratch-out resistance"] },
      buyLocations: []
    },
    {
      id: "beaux-2",
      name: { fr: "Album Esquisse Dessin Velouté", en: "Fontaine Charcoal Smooth Artpad" },
      title: { fr: "La confidence des fusains et crayons", en: "The trust of charcoal, pastel and drawing instruments" },
      description: {
        fr: "Papier bouffant d'une douceur veloutée remarquable. Le grain léger accroche les pigments sans les saturer.",
        en: "Bulky layout paper of signature soft texture. The micro-rough surfaces capture pigment lines perfectly."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "9.50 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "100 pages reliées spirale",
        ruling: "Grain léger",
        material: { fr: "Fibres nobles écologiques", en: "Prestige ecological wood-free fibers" },
        origin: { fr: "Manufacture vosgienne d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Spirale métallique invisible", "Soutien carton rigide"], en: ["Invisible back wirebound", "Rigid support backboard"] },
      buyLocations: []
    },
    {
      id: "beaux-3",
      name: { fr: "Bloc Aquarelle Coton Grain Fin", en: "Fontaine Fine Satin Cotton Block" },
      title: { fr: "Lumières et pigments d'excellence", en: "Capture maximum light and paint density" },
      description: {
        fr: "Idéal pour les paysages humides et les délavés d'une précision microscopique.",
        en: "Perfectly balanced structure designed to support moist washes and microscopic watercolor details."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "21.00 €",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "300 g/m²",
        pages: "25 feuilles d'art",
        ruling: "Grain Fin",
        material: { fr: "100% coton royal", en: "100% royal purity cotton" },
        origin: { fr: "Étival-Clairefontaine, France", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Collage à coeur", "Absorption homogène"], en: ["Internal gelatin sizing", "Homogeneous absorption"] },
      buyLocations: []
    },
    {
      id: "beaux-4",
      name: { fr: "Carnet de Voyage Centenaire", en: "Centenaire Fine Art Voyage Memoir" },
      title: { fr: "Dessinez votre périple sur du coton", en: "Sketch your wanderlust stories in genuine cotton" },
      description: {
        fr: "Couverture tissu lavable noire. Papier bouffant coton cousu, résistant à l'humidité extérieure.",
        en: "Washable structured black textile cover. Heavy sewn cotton layouts that resist ambient humidity easily."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "15.50 €",
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "300 g/m²",
        pages: "32 feuilles de coton",
        ruling: "Grain Fin",
        material: { fr: "Coton pressé à froid", en: "Cold pressed cotton fibers" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Couverture textile étanche", "Fermeture par élastique"], en: ["Waterproof canvas cover", "Heavy elastic loop"] },
      buyLocations: []
    },
    {
      id: "beaux-5",
      name: { fr: "Bloc Pastelmat Multi-Teintes", en: "Pastelmat Multi-Tone Card Block" },
      title: { fr: "La révolution du pastel sec et gras", en: "Fierce revolutionize dry and greasy pastel sketching" },
      description: {
        fr: "Cartons d'art veloutés qui évitent le recours aux fixatifs chimiques. Les pigments y adhèrent divinement.",
        en: "Velvet artboards designed to eliminate the need for chemical spray fixatives. Pastels stick effortlessly."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "26.50 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "360 g/m²",
        pages: "12 feuilles (4 couleurs)",
        ruling: "Satiné velours",
        material: { fr: "Particules de cellulose", en: "Micro-fibers of organic cellulose" },
        origin: { fr: "Ateliers d'art de la Manufacture", en: "Manufacture Fine Arts Office, France" }
      },
      features: { fr: ["Pas besoin de fixatif", "Assortiment de couleurs de terre"], en: ["No fixative required", "Earthy multi-toned sheets pack"] },
      buyLocations: []
    },
    {
      id: "beaux-6",
      name: { fr: "Cahier de Chant & Partition Fontaine", en: "Fontaine Music Harmony Manuscript" },
      title: { fr: "Gribouillez vos plus grandes compostions", en: "Scribble down your symphonies and cords" },
      description: {
        fr: "Feuilles d'écriture pour clés de sol et portées de piano. Papier dessin haut de gamme pour des corrections infinies.",
        en: "Generous sheets detailed with music staves and clefs. Premium grade sheets resilient to endless erasing."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "7.50 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "48 pages de musique",
        ruling: "Portées harmoniques",
        material: { fr: "Papier dessin satin satiné", en: "Satin sketch smooth paper" },
        origin: { fr: "Manufacture d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Effaçage impeccable", "Lignes d'impression fines"], en: ["Impeccable erase behavior", "Fine print grid lines"] },
      buyLocations: []
    },
    {
      id: "beaux-7",
      name: { fr: "Bloc Croquis Dessin Rapide", en: "Fontaine Fast Sketching Pad" },
      title: { fr: "Le complice de l'inspiration en direct", en: "Perfect partner for fast ink and charcoal capture" },
      description: {
        fr: "Idéal pour croquis urbains rapides. Grammage optimisé pour feutres fins et pastels tendres.",
        en: "Outstanding match for speedy landscape sketching. Tuned weight optimized for calligraphy and crayons."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "5.50 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "90 g/m²",
        pages: "120 feuilles détachables",
        ruling: "Uni blanc",
        material: { fr: "Pâte pur bois sélectionnée", en: "Purified chlorine-free wooden stock" },
        origin: { fr: "Manufacture vosgienne d'Art", en: "Vosges Historic Fine Art Mills" }
      },
      features: { fr: ["Grand volume de feuilles", "Grammage eco-responsable"], en: ["Large sheets capacity", "Eco-responsible pulp sourcing"] },
      buyLocations: []
    },
    {
      id: "beaux-8",
      name: { fr: "Rouleau Dessin Technique Grand Format", en: "Fontaine Ultra Strength Technical Drawing Roll" },
      title: { fr: "Vos maquettes sans aucune limite d'espace", en: "Carry huge blueprint and perspective drafting without boundaries" },
      description: {
        fr: "Idéal pour plans d'architecture de grande envergure, croquis et projets géométriques géants.",
        en: "Excellent choice for architectural projections, giant perspective sketches and layout engineering."
      },
      longDescription: { fr: "", en: "" },
      univers: "beaux-art",
      price: "32.00 €",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "160 g/m²",
        pages: "1 rouleau de 10 mètres",
        ruling: "Uni continu",
        material: { fr: "Papier à grain résistant", en: "Heavy density textured layout board" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Heavy Paper Office, France" }
      },
      features: { fr: ["Longueur continue indéformable", "Idéal plume technique"], en: ["Continuous warp-free length", "Optimized for drafting pins"] },
      buyLocations: []
    }
  ],
  "col-pollen": [
    {
      id: "pol-1",
      name: { fr: "Coffret Correspondance Royal", en: "Pollen Royal Envelope Stationery Box" },
      title: { fr: "Vos courriers sous le signe du prestige", en: "Your personal letters styled with historic royalty" },
      description: {
        fr: "Comprend assortiment de cartes et enveloppes dans des tons ivoires et crèmes gommés très chic.",
        en: "Includes beautiful assortments of stationery cards and envelopes in warm luxury creams."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "14.50 €",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "40 sets d'écriture",
        ruling: "Uni",
        material: { fr: "Papier Pollen teinté", en: "Pure bulk dyed Pollen paper stock" },
        origin: { fr: "Manufacture vosgienne d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Teinture écologique à coeur", "Enveloppes gommées"], en: ["Eco bulk dyed dye", "Classic premium glue seals"] },
      buyLocations: []
    },
    {
      id: "pol-2",
      name: { fr: "Cartes Pollen Rose Irisé", en: "Pollen Iridescent Rose Greeting Cards" },
      title: { fr: "Faites vibrer vos voeux les plus doux", en: "Let your sweet seasonal greetings shine with pearls" },
      description: {
        fr: "Une surface teintée de nacre délicate qui scintille selon l'angle de la lumière vosgienne.",
        en: "Nacre mother-of-pearl surface effect that shines reflecting ambient light with absolute grace."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "5.90 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "210 g/m²",
        pages: "20 cartes d'invitation",
        ruling: "Uni perlé",
        material: { fr: "Papier pollen perlé haut de gamme", en: "High grade pearlescent Pollen cardstock" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Eclat nacré premium", "Prise d'encre instantanée"], en: ["Premium nacre shine", "Instant smudge-free ink intake"] },
      buyLocations: []
    },
    {
      id: "pol-3",
      name: { fr: "Enveloppes Carrées Ivoire Chic", en: "Pollen Chic Ivory Square Envelopes" },
      title: { fr: "La maison délicate de vos faire-part", en: "The delicate square house for weddings and invitations" },
      description: {
        fr: "Une enveloppe carrée au format parfait de 165x165mm. Un toucher légèrement rugueux, rustique et chic.",
        en: "Square layout (165x165mm) offering luxurious rustic feel and classic premium glue seal."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "4.80 €",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "20 enveloppes de luxe",
        ruling: "Uni de création",
        material: { fr: "Papier Pollen teinté dans la masse", en: "Premium bulk dyed Pollen paper" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Patte pointue gommée", "Haute rigidité"], en: ["Pointed classical layout flaps", "Outstanding structure rigidity"] },
      buyLocations: []
    },
    {
      id: "pol-4",
      name: { fr: "Papier à Lettre Fin Linéaire", en: "Pollen Fine Linear Laid Paper" },
      title: { fr: "Le support parfait des correspondances d'épistoliers", en: "The flawless layout for deep epistolary texts" },
      description: {
        fr: "Papier laid traditionnel d'une élégance absolue. Fines lignes de vergetures visibles à la transparence.",
        en: "Laid premium stationery. Subtle horizontal vergeture lines visible through backlighting."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "8.20 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "100 g/m²",
        pages: "50 feuilles à lettres",
        ruling: "Vergé traditionnel",
        material: { fr: "Papier vergé de luxe", en: "Laid luxury paper grade" },
        origin: { fr: "Manufacture vosgienne d'Étival", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Vergetures traditionnelles", "Compatible imprimantes laser"], en: ["Traditional laid texture", "Laser and ink-jet optimized"] },
      buyLocations: []
    },
    {
      id: "pol-5",
      name: { fr: "Set Faire-Part Cacao Satiné", en: "Pollen Satin Cocoa Wedding Invitations Set" },
      title: { fr: "Accompagnez vos plus beaux événements", en: "Accompany your wedding and baby announcements with prestige" },
      description: {
        fr: "Cartes épaisses d'une teinte brun chocolat chaud satiné paired avec des enveloppes assorties doublées d'or.",
        en: "Heavy cocoa brown cards paired with gold-lined premium social envelopes of high luxury density."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "11.90 €",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "210 g/m²",
        pages: "15 parures assorties",
        ruling: "Uni chocolat",
        material: { fr: "Papier de création dense", en: "Dense specialty card stock" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Mills, France" }
      },
      features: { fr: ["Doublure or de l'enveloppe", "Cartoline rigide"], en: ["Luxury golden inner paper lining", "Rigid heavy-weight layout cardstock"] },
      buyLocations: []
    },
    {
      id: "pol-6",
      name: { fr: "Enveloppes Pollen Vert Sapin", en: "Pollen Fir Green Forest Envelopes" },
      title: { fr: "Le souffle boisé des forêts vosgiennes", en: "The dense green breathe of the Vosges pine mountains" },
      description: {
        fr: "Format DL classique 110x220mm idéal pour lettres pliées en trois et invitations corporatives.",
        en: "Classic DL format (110x220mm) well suited for tri-folded letter sheets and holiday invitations."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "6.00 €",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m²",
        pages: "25 enveloppes DL",
        ruling: "Uni vert forest",
        material: { fr: "Papier Pollen teinté masse", en: "Deep bulk dyed Pollen stock" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Couleur profonde vert montagne", "Certifié sans chlore"], en: ["Deep alpine fir green hue", "Chlorine-free certified pulp"] },
      buyLocations: []
    },
    {
      id: "pol-7",
      name: { fr: "Cartes Doubles Pollen Assorties", en: "Pollen Matched Double Folding Cards" },
      title: { fr: "Vos pliures créatives à plat", en: "Perfect vertical folding cards layout" },
      description: {
        fr: "Cartes doubles rainurées professionnellement pour un pliage parfaitement net sans écrasement des fibres.",
        en: "Pre-creased double greeting cards allowing clean folds without micro-break of surface paper fibers."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "7.50 €",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "210 g/m²",
        pages: "20 cartes doubles rainurées",
        ruling: "Uni à pliure",
        material: { fr: "Carte Pollen de création", en: "Specialty high grade wedding board" },
        origin: { fr: "Ateliers des Vosges, France", en: "Vosges Mills, France" }
      },
      features: { fr: ["Gaufrage net, pli impeccable", "Compatible feutres brillants"], en: ["Warp-free crisp pre-creasing", "Faux-calligraphy ink optimized"] },
      buyLocations: []
    },
    {
      id: "pol-8",
      name: { fr: "Kit Correspondance Poétique", en: "Pollen Poetic Seasons Mail Kit" },
      title: { fr: "La malle aux trésors des écrivains", en: "The beautiful physical chest of letter writers" },
      description: {
        fr: "Un panachage de 6 couleurs printanières et douces de cartes et d'enveloppes de luxe.",
        en: "A beautiful matched mix of 6 soft seasonal colors of luxurious cards and protective social envelopes."
      },
      longDescription: { fr: "", en: "" },
      univers: "papeterie",
      price: "16.50 €",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
      specs: {
        weight: "120 g/m² - 210 g/m²",
        pages: "40 éléments panachés",
        ruling: "Polychrome",
        material: { fr: "Pollen Assortiment d'exception", en: "Prestige Pollen assortment" },
        origin: { fr: "Manufacture d'Étival-Clairefontaine", en: "Étival-Clairefontaine, France" }
      },
      features: { fr: ["Assortiment de 6 couleurs douces", "Coffret de rangement"], en: ["6 soft coordinates pastel tones", "Durable storage giftbox"] },
      buyLocations: []
    }
  ]
};

interface CollectionViewProps {
  lang: 'FR' | 'EN';
  setCurrentPage: (page: PageId) => void;
  setSelectedProduct?: (product: Product | null) => void;
  setSelectedUnivers?: (univId: any) => void;
}

export default function CollectionView({
  lang,
  setCurrentPage,
  setSelectedProduct,
  setSelectedUnivers,
}: CollectionViewProps) {
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useState('');

  // Pagination State Details
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  useEffect(() => {
    setCurrentPageNum(1);
  }, [selectedCollectionId, searchFilter, itemsPerPage]);

  const currentCollection = DEFAULT_COLLECTIONS.find(c => c.id === selectedCollectionId);
  const currentProds = selectedCollectionId ? (COLLECTION_PRODUCTS_DATABASE[selectedCollectionId] || []) : [];

  // Filter products inline
  const filteredProducts = currentProds.filter(p => {
    const q = searchFilter.toLowerCase();
    const nameStr = p.name[l] || '';
    const titleStr = p.title[l] || '';
    const descStr = p.description[l] || '';
    return nameStr.toLowerCase().includes(q) || titleStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q);
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const validPageNum = Math.max(1, Math.min(currentPageNum, totalPages || 1));
  const paginatedProducts = filteredProducts.slice(
    (validPageNum - 1) * itemsPerPage,
    validPageNum * itemsPerPage
  );

  return (
    <div className="bg-claire-cream/40 paper-grain font-sans min-h-screen">

      {/* Hero Visual Area Header */}
      <section className="bg-gradient-to-b from-white to-[#F6F2E9] py-16 border-b border-claire-gold/15 relative">
        <div className="absolute top-4 left-6">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-claire-navy transition-colors focus:outline-none uppercase tracking-widest cursor-pointer"
            id="back-to-home-top-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'FR' ? "Retour Accueil" : "Back to Home"}</span>
          </button>
        </div>

        <div className="max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="text-[10px] font-mono font-bold text-claire-gold tracking-widest uppercase bg-claire-gold/10 px-3 py-1 rounded-sm border border-claire-gold/20 flex items-center w-fit mx-auto gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'FR' ? "MANUFACTURES HISTORIQUES" : "HISTORICAL MANUFACTURES"}</span>
          </span>
          <h2 className="font-serif text-3.5xl md:text-5xl font-bold uppercase tracking-wide text-claire-navy leading-none">
            {lang === 'FR' ? "Les Collections de Saisons" : "Our Seasonal Collections"}
          </h2>
          <p className="text-sm md:text-base text-claire-navy/70 font-sans leading-relaxed max-w-xl mx-auto font-light">
            {lang === 'FR'
              ? "Parcourez nos plus belles créations papetières. Chaque collection rassemble des objets reliés à la main, inspirés par des décennies d'art de vivre français d'exception."
              : "Explore our finest curated writing and craft ensembles. Each collection groups objects built with secular precision, carrying the elegant vibe of French heritage."}
          </p>
        </div>
      </section>

      {/* Main layout container */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {!selectedCollectionId ? (
          /* ALL COLLECTIONS OVERVIEW CARD GRID LISTING */
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {DEFAULT_COLLECTIONS.map((col, idx) => {
                const count = (COLLECTION_PRODUCTS_DATABASE[col.id] || []).length;
                return (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className="bg-white border border-zinc-150 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group vellum-card"
                  >
                    <div>
                      {/* Image Block banner with dark gradient overlay */}
                      <div className="h-56 relative overflow-hidden">
                        <img
                          src={col.image}
                          alt={col.name[l]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
                          <span className="font-mono text-[9px] font-bold tracking-widest text-[#BDC3C7] uppercase">
                            Clairefontaine — 1858
                          </span>
                          <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wider mt-1">
                            {col.name[l]}
                          </h3>
                        </div>
                      </div>

                      {/* Info and stats block */}
                      <div className="p-6 space-y-3">
                        <p className="text-xs font-bold text-claire-gold font-mono uppercase tracking-widest">
                          {col.tagline[l]}
                        </p>
                        <p className="text-xs text-claire-navy/70 font-sans leading-relaxed">
                          {col.description[l]}
                        </p>

                        {/* Miniature product showcase strip */}
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-semibold text-zinc-400 uppercase block mb-1.5 border-b border-zinc-100 pb-1">
                            {lang === 'FR' ? "Échantillons de la gamme" : "Featured collection contents"}
                          </span>
                          <div className="flex gap-2.5 items-center">
                            {(COLLECTION_PRODUCTS_DATABASE[col.id] || []).slice(0, 3).map((item, pidx) => (
                              <div key={pidx} className="flex items-center gap-1 bg-zinc-50 border border-zinc-200 p-1.5 rounded-lg max-w-[125px]">
                                <img
                                  src={item.image}
                                  alt={item.name[l]}
                                  className="w-7 h-7 object-cover rounded border border-zinc-300 shrink-0"
                                />
                                <span className="text-[8px] font-sans text-claire-navy truncate font-medium">
                                  {item.name[l]}
                                </span>
                              </div>
                            ))}
                            {(COLLECTION_PRODUCTS_DATABASE[col.id] || []).length > 3 && (
                              <span className="text-[9px] font-mono font-bold text-[#A38654] pl-1">
                                +{(COLLECTION_PRODUCTS_DATABASE[col.id] || []).length - 3}
                              </span>
                            )}
                            {count === 0 && (
                              <span className="text-[10px] text-zinc-400 font-serif italic">
                                {lang === 'FR' ? "Aucun produit pour l'instant" : "Empty collection"}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom activation button */}
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-zinc-100 bg-zinc-50/50">
                      <span className="text-[11px] font-mono font-bold text-claire-navy bg-claire-gold/15 py-1 px-3 border border-claire-gold/25 rounded-full uppercase">
                        {count} {lang === 'FR' ? "Objets" : "Items"}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedCollectionId(col.id);
                          window.scrollTo({ top: 0, behavior: 'instant' as any });
                        }}
                        className="bg-claire-blue hover:bg-[#1A368E] text-white py-2 px-5 rounded text-[10px] font-bold tracking-widest uppercase transition-colors flex items-center gap-1 cursor-pointer"
                        id={`check-collection-btn-${col.id}`}
                      >
                        <span>{lang === 'FR' ? "Consulter la Collection" : "Check Collection"}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* General informational footer block */}
            <div className="bg-[#FAF7F2] border border-claire-gold/20 p-8 rounded-2xl flex flex-col md:flex-row items-center gap-6">
              <div className="p-3.5 rounded-full bg-white border border-claire-gold/15 shrink-0">
                <BookOpen className="w-8 h-8 text-claire-gold" />
              </div>
              <div className="space-y-1 text-center md:text-left">
                <h4 className="font-display font-medium text-base text-claire-navy uppercase">
                  {lang === 'FR' ? "Manufacture de tradition séculaire" : "French Traditional Stationery Heritage"}
                </h4>
                <p className="text-xs text-claire-navy/70 font-sans leading-relaxed">
                  {lang === 'FR'
                    ? "Toutes nos gammes de correspondances, beaux-arts et cahiers d'écritures sont formulées avec soin dans les Vosges. Utilisez la recherche de catalogue et notre pagination fluide pour explorer notre répertoire d'exception."
                    : "All our elegant envelopes, artboards and writing pads are carefully designed in the historic French Vosges. Utilize our custom directory lookup and interactive pagination to explore the models."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* DETAILED COLLECTION VIEW: ACTIVE STATE IN INSPECTION */
          <div className="space-y-8">
            {/* Header / Meta Info Area with Back action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6 font-sans">
              <button
                onClick={() => {
                  setSelectedCollectionId(null);
                  setSearchFilter('');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-claire-navy transition-colors focus:outline-none uppercase tracking-widest cursor-pointer w-fit"
                id="back-to-collections-btn"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'FR' ? "Toutes les collections" : "Back to Collections"}</span>
              </button>
            </div>

            {/* Collection focus overview hero banner card */}
            <div className="bg-[#1A1A1A] p-8 md:p-12 rounded-2xl border border-claire-gold/20 text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row gap-8 items-center">
              <div className="absolute top-2 right-2 bg-white/5 font-mono text-[8px] font-semibold text-[#BDC3C7] tracking-widest uppercase py-1 px-3 rounded-lg border border-white/10 select-none">
                {currentCollection?.id}
              </div>

              {/* Cover layout */}
              <div className="w-32 h-32 md:w-44 md:h-44 rounded-xl overflow-hidden shadow-2xl shrink-0 border border-white/20">
                <img
                  src={currentCollection?.image}
                  alt={currentCollection?.name[l]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-center md:text-left flex-1 min-w-0">
                <span className="text-[10px] font-mono font-bold text-claire-accent-gold tracking-widest uppercase block">
                  {lang === 'FR' ? "L'Exquise Manufacture d'Étival" : "MANUFACTURE ARCHIVE CATEGORY"}
                </span>
                <h3 className="font-serif text-2.5xl md:text-4xl font-black uppercase text-claire-cream tracking-wide">
                  {currentCollection?.name[l]}
                </h3>
                <p className="text-xs font-mono font-bold text-claire-accent-gold uppercase tracking-wider italic">
                  "{currentCollection?.tagline[l]}"
                </p>
                <p className="text-xs text-[#BDC3C7] font-serif leading-relaxed line-clamp-3">
                  {currentCollection?.description[l]}
                </p>
                <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-mono text-zinc-400">
                  <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded border border-white/10">
                    <CheckCircle2Icon className="w-3.5 h-3.5 text-claire-accent-gold" />
                    <span>{currentProds.length} {lang === 'FR' ? "produits disponibles" : "items in list"}</span>
                  </span>
                  <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded border border-white/10">
                    <span>STATUS: APPROVED PAPERS</span>
                  </span>
                </div>
              </div>
            </div>

            {/* SEARCH AREA */}
            <div className="bg-white border border-zinc-150 rounded-xl p-5 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-0.5">
                  <h4 className="font-display font-medium text-sm text-claire-navy uppercase">
                    {lang === 'FR' ? "Cabinet de recherche du catalogue" : "Collection Directory & Search"}
                  </h4>
                  <p className="text-[11px] text-zinc-500 font-serif leading-relaxed italic">
                    {lang === 'FR'
                      ? "Filtrez instantanément les produits de notre gamme d'exception ci-dessous."
                      : "Search and filter through the products of our seasonal capsule list below."}
                  </p>
                </div>

                {/* Inline filter search input */}
                <div className="relative w-full md:w-64 shrink-0">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder={lang === 'FR' ? "Rechercher par nom, motif..." : "Quick search..."}
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-2 pl-9 pr-4 rounded-lg text-xs outline-none transition-all"
                    id="collection-product-filter"
                  />
                  {searchFilter && (
                    <button
                      onClick={() => setSearchFilter('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 hover:text-claire-navy font-mono"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* PRODUCTS DISPLAY LISTING IN LINE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
              <AnimatePresence mode="popLayout">
                {paginatedProducts.map((prod) => (
                  <motion.div
                    key={prod.id}
                    layout
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white border border-zinc-150 hover:border-claire-gold/35 rounded-2xl p-5 hover:shadow-lg transition-all flex gap-5 group relative vellum-card"
                  >
                    {/* Image thumb */}
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden shrink-0 border border-zinc-200 shadow-sm bg-zinc-50">
                      <img
                        src={prod.image}
                        alt={prod.name[l]}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Meta and stats content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="space-y-1.5 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-claire-gold">
                            {prod.price}
                          </span>
                          <span className="text-[8px] font-mono tracking-wider bg-zinc-100 uppercase border border-zinc-250 font-bold px-1.5 py-0.5 text-zinc-500 rounded">
                            {prod.specs.weight || "90g"}
                          </span>
                        </div>
                        <h4 className="font-display font-medium text-base text-claire-navy leading-snug group-hover:text-claire-blue transition-colors">
                          {prod.name[l]}
                        </h4>
                        <p className="text-[10px] text-zinc-500 font-serif leading-none italic">
                          "{prod.title[l]}"
                        </p>
                        <p className="text-[11px] text-claire-navy/70 font-sans leading-relaxed line-clamp-2">
                          {prod.description[l]}
                        </p>
                      </div>

                      {/* Link to view detail if standard */}
                      {setSelectedProduct && (
                        <button
                          onClick={() => {
                            setSelectedProduct(prod);
                            if (setSelectedUnivers) {
                              setSelectedUnivers(selectedCollectionId === 'col-beauxarts' ? 'beaux-art' : 'papeterie');
                            }
                            setCurrentPage('univers');
                          }}
                          className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-claire-gold hover:text-claire-blue uppercase tracking-wider focus:outline-none w-fit group-hover:translate-x-1 transition-transform cursor-pointer"
                          id={`view-detail-custom-btn-${prod.id}`}
                        >
                          <span>{lang === 'FR' ? "Fiche produit" : "Examine paper sheet"}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredProducts.length === 0 && (
                <div className="col-span-full bg-white border border-zinc-150 rounded-2xl p-16 text-center space-y-3">
                  <Package className="w-12 h-12 text-zinc-300 mx-auto animate-pulse" />
                  <p className="font-serif italic text-zinc-500 text-sm">
                    {lang === 'FR'
                      ? "Aucune merveille ne correspond au filtre de recherche."
                      : "No products correspond to your filter search parameters."}
                  </p>
                  <button
                    onClick={() => setSearchFilter('')}
                    className="bg-claire-blue hover:bg-claire-navy text-white text-[10px] font-bold tracking-widest uppercase py-2 px-5 rounded-lg focus:outline-none"
                    id="clear-filter-btn"
                  >
                    {lang === 'FR' ? "Réinitialiser" : "Reset filter"}
                  </button>
                </div>
              )}
            </div>

            {/* INTEGRATED PAGINATION CONTROLS BAR */}
            {totalPages > 1 && (
              <div className="bg-white border border-zinc-150 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm font-sans mb-12">
                <div className="text-xs text-claire-navy/70">
                  {lang === 'FR' ? (
                    <span>
                      Affichage de <strong className="font-mono text-claire-navy">{Math.min((validPageNum - 1) * itemsPerPage + 1, filteredProducts.length)}</strong> à{" "}
                      <strong className="font-mono text-claire-navy">{Math.min(validPageNum * itemsPerPage, filteredProducts.length)}</strong> sur{" "}
                      <strong className="font-mono text-claire-navy">{filteredProducts.length}</strong> modèles correspondants
                    </span>
                  ) : (
                    <span>
                      Showing <strong className="font-mono text-claire-navy">{Math.min((validPageNum - 1) * itemsPerPage + 1, filteredProducts.length)}</strong> to{" "}
                      <strong className="font-mono text-claire-navy">{Math.min(validPageNum * itemsPerPage, filteredProducts.length)}</strong> of{" "}
                      <strong className="font-mono text-claire-navy">{filteredProducts.length}</strong> matching models
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 font-mono text-xs">
                  <button
                    disabled={validPageNum === 1}
                    onClick={() => {
                      setCurrentPageNum(prev => Math.max(1, prev - 1));
                      document.getElementById('collection-product-filter')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-colors focus:outline-none ${
                      validPageNum === 1
                        ? "text-zinc-300 border-zinc-100 bg-zinc-50 cursor-not-allowed"
                        : "text-claire-navy hover:text-claire-blue border-zinc-200 hover:border-claire-blue bg-white cursor-pointer"
                    }`}
                  >
                    {lang === 'FR' ? "Précédent" : "Prev"}
                  </button>

                  {Array.from({ length: totalPages }).map((_, i) => {
                    const pageIndex = i + 1;
                    return (
                      <button
                        key={pageIndex}
                        onClick={() => {
                          setCurrentPageNum(pageIndex);
                          document.getElementById('collection-product-filter')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-8 h-8 rounded-lg border transition-colors font-bold text-xs flex items-center justify-center focus:outline-none ${
                          validPageNum === pageIndex
                            ? "bg-claire-navy text-white border-claire-navy font-mono"
                            : "bg-white text-zinc-650 hover:text-claire-navy border-zinc-250 hover:border-zinc-350 cursor-pointer"
                        }`}
                      >
                        {pageIndex}
                      </button>
                    );
                  })}

                  <button
                    disabled={validPageNum === totalPages}
                    onClick={() => {
                      setCurrentPageNum(prev => Math.min(totalPages, prev + 1));
                      document.getElementById('collection-product-filter')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-colors focus:outline-none ${
                      validPageNum === totalPages
                        ? "text-zinc-300 border-zinc-100 bg-zinc-50 cursor-not-allowed"
                        : "text-claire-navy hover:text-claire-blue border-zinc-200 hover:border-claire-blue bg-white cursor-pointer"
                    }`}
                  >
                    {lang === 'FR' ? "Suivant" : "Next"}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-zinc-400 font-serif italic text-xs">
                    {lang === 'FR' ? "Modèles par page :" : "Models per page:"}
                  </span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPageNum(1);
                    }}
                    className="bg-zinc-50 border border-zinc-200 py-1.5 px-2.5 rounded-lg text-xs outline-none focus:ring-1 focus:ring-claire-blue font-mono font-bold text-claire-navy"
                  >
                    <option value={4}>4</option>
                    <option value={6}>6</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

    </div>
  );
}

// Inline mini helper since it could vary based on icon pack
function CheckCircle2Icon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
