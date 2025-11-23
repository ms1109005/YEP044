
import { Product } from './types';

export const products: Product[] = [
  {
    id: 'kit-expedition',
    name: 'Kit Rando "EXPEDITION"',
    description: "L'autonomie totale pour les treks engagés. Résiste à l'immersion et aux chocs.",
    price: 179.00,
    category: 'kits',
    imageColor: 'bg-gradient-to-br from-orange-400 to-orange-300',
    badges: ['Best-seller'],
    specs: ['20.000 mAh', 'Étanche IP65', 'Charge Rapide 35W'],
    inStock: true,
    images: [
      'images/kit-expedition.jpg'
    ],
    longDescription: `
      <p><strong>Le kit ultime pour l'aventure.</strong></p>
      <p>Le Kit EXPEDITION est conçu pour ceux qui partent loin et longtemps. Il combine notre panneau solaire flexible haute performance avec la batterie Xtorm Rugged 20K, une référence mondiale en matière de résistance.</p>
      <p>Que vous soyez sur le GR20, en Islande ou en haute montagne, ce kit vous assure une réserve d'énergie constante et fiable, quelles que soient les conditions météorologiques.</p>
    `,
    features: [
      "Autonomie illimitée grâce au solaire",
      "Résistance totale à l'eau et aux chocs (IP65)",
      "Lampe torche intégrée 100 lumens",
      "Fixation universelle sur tout sac à dos"
    ],
    technicalSpecs: {
        capacity: "20.000 mAh (74Wh)",
        input: "USB-C PD 35W",
        output: "2x USB-C, 2x USB-A (Max 35W)",
        weight: "Panneau (200g) + Batterie (540g)",
        waterproof: "IP65 (Batterie et Panneau)",
        warranty: "3 ans",
        boxContents: "Panneau Flex 10W, Batterie Xtorm Rugged 20K, Câble USB-C, Mousquetons"
    }
  },
  {
    id: 'kit-essentiel',
    name: 'Kit Rando "ESSENTIEL"',
    description: "L'alternative légère et éthique. Parfait pour la journée ou les études. Coque 100% recyclée.",
    price: 99.00,
    category: 'kits',
    imageColor: 'bg-gradient-to-br from-gray-200 to-gray-300',
    badges: [],
    specs: ['10.000 mAh', 'Poids Plume (210g)', 'Assemblé Jura'],
    inStock: true,
    images: [
      'images/kit-essentiel.jpg'
    ],
    longDescription: `
        <p><strong>Léger, Local, Durable.</strong></p>
        <p>Le Kit ESSENTIEL associe la performance de notre panneau solaire flexible à l'éthique de la batterie La Française. C'est le choix idéal pour le randonneur soucieux de son poids et de son impact écologique.</p>
        <p>Avec seulement 210g pour la batterie, vous ne sentirez même pas que vous transportez une centrale électrique.</p>
    `,
    features: [
        "Poids ultra-léger",
        "Batterie fabriquée en France",
        "Plastiques 100% recyclés",
        "Format poche idéal"
    ],
    technicalSpecs: {
        capacity: "10.000 mAh",
        input: "USB-C",
        output: "USB-A & USB-C (22.5W)",
        weight: "Panneau (200g) + Batterie (210g)",
        origin: "Assemblage France (Jura)",
        warranty: "3 ans",
        boxContents: "Panneau Flex 10W, Batterie La Française 10K, Câble, Mousquetons"
    }
  },
  {
    id: 'batt-rugged',
    name: 'Batterie "Xtorm Rugged 20K"',
    description: "La batterie des survivants. Chute, boue, pluie : elle résiste à tout. Lampe torche intégrée.",
    price: 89.00,
    category: 'batteries',
    imageColor: 'bg-gradient-to-br from-primary to-green-600',
    badges: ['Outdoor Expert'],
    specs: ['20.000 mAh', 'IP65', 'Anti-Choc'],
    inStock: true,
    images: [
      'images/batt-rugged.jpg'
    ],
    longDescription: `
        <h3>IP65 Water Resistant</h3>
        <p>This power bank has been designed and tested to be IP65 water resistant, meaning you don’t have to worry about unpredictable weather or accidentally dropping the power bank in shallow water. Perfect for any situation when exploring the outdoors!</p>
        
        <h3>Recharge your phone 4x</h3>
        <p>Don’t let the compact design fool you, this power bank packs a powerful 20.000mAh battery that’s large enough to recharge your phone at least 4 times. You can also easily charge other small electronic devices such as a digital camera, GPS or drone.</p>
        
        <h3>Fast charge any device</h3>
        <p>The power bank features a USB-C Power Delivery port capable of 35W in-/output, as well as two regular USB ports with Quick Charge 3.0.</p>
    `,
    features: [
        "20.000mAh internal battery",
        "Charges 4 devices at the same time",
        "Integrated Flashlight",
        "Water-resistant IP65",
        "Shockproof design"
    ],
    technicalSpecs: {
        brand: "Xtorm",
        capacity: "20.000 mAh (74Wh)",
        input: "USB-C PD 35W",
        output: "1x USB-C PD (35W), 1x USB-C (15W), 2x USB-A QC 3.0 (18W)",
        weight: "540g",
        dimensions: "23.60 x 11.90 x 3.00 cm",
        waterproof: "IP65",
        warranty: "2 ans",
        material: "ABS, PC"
    }
  },
  {
    id: 'batt-fuel-27k',
    name: 'Xtorm Fuel 27K Laptop',
    description: "La centrale électrique de poche. 67W de puissance pour recharger votre ordinateur portable.",
    price: 119.00,
    category: 'batteries',
    imageColor: 'bg-gradient-to-br from-gray-800 to-gray-600 text-white',
    badges: ['Charge PC'],
    specs: ['27.000 mAh', '67W Ultra Charge', 'Écran Digital'],
    inStock: true,
    images: [
       'images/batt-fuel-27k.jpg'
    ],
    longDescription: `
        <h3>Large capacity of 27K mAh</h3>
        <p>With a robust capacity of 27.000mAh, this Power Bank will keep your devices charged all day long. Whether you're travelling, working on-the-go or just on the road, you'll get enough extra energy to get you through the day. This high capacity of 27K mAh is more than enough to fully charge your smartphone at least 5x and your laptop at least once.</p>

        <h3>Fast-charge your laptop with 67W USB-C PD</h3>
        <p>This FS5 Power Bank has a super-fast 67W USB-C PD port that lets you quickly charge iPhone and Android smartphones, tablets, laptops and any other compatible device. The Power Bank itself is fully charged within 2.5 hours.</p>

        <h3>Suitable for airplane</h3>
        <p>The battery capacity of 27.000mAh is the maximum capacity you are allowed to take with you in your hand luggage during air travel.</p>
    `,
    features: [
        "27.000mAh battery capacity",
        "Charges Laptops (67W)",
        "2x USB-C port, 1x USB-A port",
        "Mainly made from recycled plastics (GRS)",
        "Smart digital display"
    ],
    technicalSpecs: {
        brand: "Xtorm",
        capacity: "27.000 mAh (99.9Wh)",
        input: "USB-C PD 67W",
        output: "1x USB-C PD (67W), 1x USB-C PD (27W), 1x USB-A QC 3.0 (18W)",
        weight: "598g",
        dimensions: "16.80 x 8.30 x 3.30 cm",
        warranty: "2 ans",
        material: "100% GRS Recycled Plastics, ABS, PC"
    }
  },
  {
    id: 'batt-fuel-20k',
    name: 'Xtorm Fuel 20K',
    description: "Puissance pure et design moderne. L'équilibre parfait entre capacité et rapidité.",
    price: 69.00,
    category: 'batteries',
    imageColor: 'bg-gradient-to-br from-gray-200 to-gray-300',
    badges: ['Performance'],
    specs: ['20.000 mAh', '35W Fast Charge', 'Écran Digital'],
    inStock: true,
    images: [
       'images/batt-fuel-20k.jpg'
    ],
    longDescription: `
        <h3>Powerful 20.000mAh capacity</h3>
        <p>Never run out of battery again! With a robust 20.000mAh capacity, this Xtorm Power Bank ensures you have more than enough power to keep your devices charged throughout the day. There’s more than enough power to fully charge your smartphone at least 4x!</p>

        <h3>Fast Charging with 35W USB-C PD</h3>
        <p>The Power Bank features a high-speed 35W USB-C Power Delivery (PD) port, ensuring rapid charging for iPhone and Android smartphones, tablets, and other compatible devices.</p>
    `,
    features: [
        "20.000mAh battery capacity",
        "4x fast-charging smartphone",
        "2x 35W USB-C PD port",
        "Smart digital display",
        "Environmentally Conscious Design"
    ],
    technicalSpecs: {
        brand: "Xtorm",
        capacity: "20.000 mAh (74Wh)",
        input: "USB-C PD 35W",
        output: "2x USB-C PD (35W), 1x USB-A QC 3.0 (18W)",
        weight: "400g",
        dimensions: "14.30 x 7.70 x 2.80 cm",
        warranty: "2 ans",
        material: "100% GRS Recycled Plastics"
    }
  },
  {
    id: 'batt-go2',
    name: 'Xtorm Go2 20K',
    description: "L'essentiel sans compromis. Une énorme capacité de 20.000 mAh à petit prix.",
    price: 39.95,
    category: 'batteries',
    imageColor: 'bg-gradient-to-br from-gray-100 to-white',
    badges: ['Meilleur Prix'],
    specs: ['20.000 mAh', '15W Standard', 'Éco-conception'],
    inStock: true,
    images: [
        'images/batt-go2.jpg'
    ],
    longDescription: `
        <h3>FastCharge at least 4 times!</h3>
        <p>With this Xtorm Go2 Power Bank and its enormous capacity of 20,000mAh, your charging stress disappears immediately. The 15W FastCharge ensures that your devices are fully charged in no time, for at least 4 times on a single charge!</p>

        <h3>No power outlet? No problem!</h3>
        <p>By using the latest technologies, the large capacity of 20,000mAh fits in this compact Go2 Power Bank. It easily fits in your bag or backpack. During air travel, the Power Bank hardly takes up any space.</p>

        <h3>The sustainable choice</h3>
        <p>The housing of this Go2 Power Bank is 100% made of recycled plastic and is certified with the globally recognized GRS certificate!</p>
    `,
    features: [
        "1x USB-A & 1x USB-C connection",
        "15W FastCharge",
        "Capacity 20,000mAh -> 4+ phone charges",
        "Housing 100% made of recycled plastic (GRS)"
    ],
    technicalSpecs: {
        brand: "Xtorm",
        capacity: "20.000 mAh (74Wh)",
        input: "USB-C (15W)",
        output: "1x USB-C (15W), 1x USB-A (15W)",
        weight: "423g",
        dimensions: "14.20 x 7.20 x 2.76 cm",
        warranty: "2 ans",
        material: "ABS, PC (Recycled)"
    }
  },
  {
    id: 'batt-fr',
    name: 'La Française 10K',
    description: "Élégance et performance. Une batterie ultra-compacte assemblée en France.",
    price: 49.00,
    category: 'batteries',
    imageColor: 'bg-gradient-to-br from-blue-100 to-white',
    badges: ['Made in France'],
    specs: ['10.000 mAh', 'Garantie 3 ans', 'Format Poche'],
    inStock: true,
    images: [
        'images/batt-fr.jpg'
    ],
    longDescription: `
        <p><strong>Batterie "La Française 10K" (Modèle ALEX) - L'alternative éthique et locale.</strong></p>
        <p>Cette batterie incarne notre engagement pour un circuit court. Assemblée dans le Jura, elle limite drastiquement l'impact carbone lié au transport tout en soutenant l'industrie française.</p>
        <p>Malgré sa fabrication locale, elle ne fait aucun compromis sur la performance avec une charge rapide 22.5W et un format ultra-compact qui se glisse dans n'importe quelle poche de sac à dos.</p>
    `,
    features: [
        "Origine Certifiée : Assemblée en France (Jura)",
        "Garantie Étendue : 3 ans",
        "Éco-conception : Coque en ABS Recyclé",
        "Poids Plume : Seulement 210g"
    ],
    technicalSpecs: {
        brand: "Meaning Crafters",
        capacity: "10.000 mAh",
        input: "USB-C",
        output: "USB-A & USB-C (22.5W Charge Rapide)",
        weight: "210g",
        dimensions: "140 x 67 x 15.7 mm",
        origin: "France",
        warranty: "3 ans",
        material: "Recycled ABS"
    }
  },
  {
    id: 'solar-flex',
    name: 'Panneau Solaire "FLEX"',
    description: "Le module solaire seul. Équipez un second sac ou remplacez votre panneau actuel.",
    price: 45.00,
    category: 'accessoires',
    imageColor: 'bg-gradient-to-br from-orange-500 to-yellow-400',
    badges: [],
    specs: ['10W Haute efficacité', 'Flexible', 'Mousquetons fournis'],
    inStock: true,
    images: [
        'images/solar-flex.jpg'
    ],
    longDescription: "<p>Le cœur du système SUNBAG. Ce panneau solaire monocristallin flexible de 10W offre un rendement exceptionnel même par temps voilé. Il est équipé d'œillets renforcés pour une fixation facile sur n'importe quel sac à dos grâce aux mousquetons fournis.</p>",
    technicalSpecs: {
        capacity: "10 Watts",
        output: "USB-A 5V/2A",
        weight: "200g",
        dimensions: "Format A4 environ",
        waterproof: "IP65 (Face avant)",
        warranty: "3 ans"
    }
  },
  {
    id: 'sunbag-one',
    name: 'Sac à Dos "SUNBAG ONE"',
    description: "Un sac technique de 40L avec compartiment solaire natif. Dos ventilé et passages de câbles.",
    price: 249.00,
    category: 'accessoires',
    imageColor: 'bg-gradient-to-br from-primary to-black',
    badges: ['Nouveau'],
    specs: ['40 Litres', 'Tissu Ripstop', 'Ergonomie Trekking'],
    inStock: true,
    images: [
        'images/sunbag-one.jpg'
    ],
    longDescription: "<p>Le SUNBAG ONE est l'aboutissement de notre vision. Conçu spécifiquement pour intégrer le panneau solaire, il dispose d'un compartiment dédié 'Power Station' pour protéger votre batterie tout en la gardant connectée. Son dos ventilé et ses bretelles ergonomiques en font un véritable sac de trek.</p>",
    technicalSpecs: {
        capacity: "40 Litres",
        material: "Nylon Ripstop & Matériaux revalorisés",
        weight: "1.2 kg (à vide)",
        features: "Housse de pluie, Passages de câbles internes, Dos filet tendu",
        warranty: "2 ans"
    }
  }
];
