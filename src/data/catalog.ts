import { SITE_CONFIG, computeFinalPrice, type Lang } from '../config/siteConfig';
import {
  IMPORTED_ACCESSORIES,
  IMPORTED_MACHINES,
  IMPORTED_NEWS,
  IMPORTED_VECTORS,
} from './importedArticles';
import { EXTRA_MACHINES } from './importedExtra';
import { HIDDEN_SKUS, PRICE_TO_CHECK_SKUS } from './hiddenProducts';

export type MachineCategory =
  | 'cnc-router'
  | 'fiber-laser'
  | 'laser-co2'
  | 'cnc-plasma'
  | 'machines-bois'
  | 'machines-beton'
  | 'machines-outils';

export type CatalogFilterCategory = 'all' | 'cnc-machines' | MachineCategory;

export const CNC_SUBCATEGORIES: MachineCategory[] = [
  'cnc-router',
  'cnc-plasma',
  'fiber-laser',
  'laser-co2',
];

export function matchesCatalogCategory(
  machine: Machine,
  filter: CatalogFilterCategory
): boolean {
  if (filter === 'all') return true;
  if (filter === 'cnc-machines') return CNC_SUBCATEGORIES.includes(machine.category);
  return machine.category === filter;
}

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface Machine {
  id: string;
  slug: string;
  sku: string;
  category: MachineCategory;
  sourceGroup?: string;
  name: LocalizedText;
  shortSubtitle: LocalizedText;
  powerHighlight: LocalizedText;
  workingArea: string;
  power: string;
  materials: LocalizedText;
  maxThickness: LocalizedText;
  recommendedUse: LocalizedText;
  precision: string;
  electricalSupply: string;
  controlSystem: string;
  basePriceMAD: number | null;
  image: string;
  fallbackImage?: string;
  featured: boolean;
  inStockCasablanca: boolean;
  description: LocalizedText;
  technicalSpecs: Array<{ label: LocalizedText; value: string | LocalizedText }>;
}

export interface UsedMachine {
  id: string;
  sku: string;
  year: number;
  hoursUsed: string;
  name: LocalizedText;
  condition: LocalizedText;
  workingArea: string;
  power: string;
  warranty: LocalizedText;
  basePriceMAD: number | null;
  image: string;
  inspectionPoints: LocalizedText[];
}

export interface CncNewsArticle {
  id: string;
  slug: string;
  date: string;
  readTime: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
  image: string;
}

export interface AccessoryItem {
  id: string;
  category: 'laser' | 'cnc' | 'plasma' | 'sav';
  name: LocalizedText;
  spec: LocalizedText;
  basePriceMAD: number | null;
  image?: string;
  fallbackImage?: string;
  availability: LocalizedText;
}

export interface CaseStudy {
  id: string;
  sector: LocalizedText;
  clientName: string;
  city: LocalizedText;
  machineUsed: string;
  metricHeadline: LocalizedText;
  summary: LocalizedText;
  quote: LocalizedText;
  author: LocalizedText;
  previewImage: string;
  workshopDuration: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type VectorFormat = 'DXF' | 'CDR' | 'SVG' | 'PDF';

export interface VectorFile {
  id: string;
  code: string;
  title: LocalizedText;
  category: LocalizedText;
  formats: VectorFormat[];
  recommendedMachine: LocalizedText;
  dimensionsMm: string;
  downloads: number;
  image?: string;
  downloadUrl?: string;
  patternType:
    | 'mashrabiya'
    | 'zellige'
    | 'facade'
    | 'bracket'
    | 'arabesque'
    | 'joinery'
    | 'signage'
    | 'gate';
}

export const MACHINE_CATEGORIES: Array<{
  id: MachineCategory;
  label: LocalizedText;
  shortDesc: LocalizedText;
}> = [
  {
    id: 'cnc-router',
    label: { fr: 'CNC Router', ar: 'راوتر CNC' },
    shortDesc: {
      fr: 'Routeurs 1325 / 1530 / 2030, multi-têtes, 4 axes & pierre',
      ar: 'راوتر 1325 / 1530 / 2030 متعدد الرؤوس، 4 محاور وحفر الحجر',
    },
  },
  {
    id: 'cnc-plasma',
    label: { fr: 'CNC Plasma', ar: 'بلازما CNC' },
    shortDesc: {
      fr: 'Tables plasma 1530 / Gantry haute précision pour métaux',
      ar: 'طاولات بلازما 1530 / Gantry عالية الدقة لقص المعادن',
    },
  },
  {
    id: 'fiber-laser',
    label: { fr: 'Laser Fiber', ar: 'ليزر فايبر' },
    shortDesc: {
      fr: 'Découpe tôle & tube 1kW à 6kW + marquage laser fibre',
      ar: 'قص الصفائح والأنابيب 1 إلى 6 كيلوواط + نقش الليزر فايبر',
    },
  },
  {
    id: 'laser-co2',
    label: { fr: 'Laser CO2', ar: 'ليزر CO2' },
    shortDesc: {
      fr: 'Découpe & gravure plexiglas, bois, MDF, cuir et textile',
      ar: 'قص ونقش البليكسي، الخشب، MDF، الجلد والمنسوجات',
    },
  },
  {
    id: 'machines-bois',
    label: { fr: 'Machine Bois', ar: 'آلات النجارة' },
    shortDesc: {
      fr: 'Scies coulissantes, combinées, plaqueuses de chants & presses',
      ar: 'مناشير الألواح، آلات النجارة المركبة، تلصيق الحواف والمكابس',
    },
  },
  {
    id: 'machines-beton',
    label: { fr: 'Machines Beton', ar: 'آلات الباطون' },
    shortDesc: {
      fr: 'Machines Polybloc briques/béton, règles & vibrateurs',
      ar: 'آلات تصنيع البلوك والبريك، المساطر والهزازات الحرارية والكهربائية',
    },
  },
  {
    id: 'machines-outils',
    label: { fr: 'Machines-Outils', ar: 'الآلات والمعدات' },
    shortDesc: {
      fr: 'Équipements industriels, tôlerie, moteurs, bijouterie & ateliers',
      ar: 'معدات صناعية، الصفائح، المحركات، الصياغة وتجهيزات الورشات',
    },
  },
];

export const MACHINES: Machine[] = [...IMPORTED_MACHINES, ...EXTRA_MACHINES].filter((m) => !HIDDEN_SKUS.has(m.sku)).map(
  (m) => (PRICE_TO_CHECK_SKUS.has(m.sku) ? { ...m, basePriceMAD: null } : m)
);

const _LEGACY_PLACEHOLDER_MACHINES: Machine[] = [
  {
    id: 'fl-3015-3kw',
    slug: 'fiber-laser-mgi-lf3015-3000w',
    sku: 'MGI-LF3015-3K',
    category: 'fiber-laser',
    name: {
      fr: 'Fiber Laser MGI-LF3015 · 3000W',
      ar: 'ليزر فايبر MGI-LF3015 · 3000 واط',
    },
    shortSubtitle: {
      fr: 'Découpe métal haute vitesse 3000×1500 mm, enceinte sécurisée',
      ar: 'قص المعادن عالي السرعة 3000×1500 مم مع هيكل حماية مغلق',
    },
    powerHighlight: { fr: '3000W · ±0,02 mm', ar: '3000 واط · ±0.02 مم' },
    workingArea: '3000 × 1500 mm',
    power: '3000 W (Source MAX / Raycus)',
    materials: {
      fr: 'Acier carbone, Inox, Aluminium, Laiton, Galva',
      ar: 'فولاذ كربوني، إينوكس، ألمنيوم، نحاس، حديد مجلفن',
    },
    maxThickness: {
      fr: 'Acier 20 mm · Inox 10 mm · Alu 8 mm',
      ar: 'فولاذ 20 مم · إينوكس 10 مم · ألمنيوم 8 مم',
    },
    recommendedUse: {
      fr: 'Métallerie fine, tôlerie industrielle, façades architecturales',
      ar: 'الحدادة الدقيقة، صناعة الصفائح والواجهات المعمارية',
    },
    precision: '±0,02 mm',
    electricalSupply: '380V Triphasé · 50 Hz',
    controlSystem: 'CypCut Pro + Auto-Focus Raytools',
    basePriceMAD: 210000,
    image: SITE_CONFIG.assets.fiberLaser,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Conçue pour les ateliers de tôlerie et de chaudronnerie exigeants, la MGI-LF3015 3000W combine un bâti mécano-soudé détensionné à 600 °C, une tête autofocus intelligente et une servo-motorisation japonaise pour une coupe nette sans bavures.',
      ar: 'صُممت آلة MGI-LF3015 بقدرة 3000 واط لورشات الصفائح والصناعات المعدنية الدقيقة، وتجمع بين هيكل معالج حرارياً ورأس تركيز تلقائي ومحركات سيرفو عالية الدقة لضمان قص نظيف بدون زوائد.',
    },
    technicalSpecs: [
      { label: { fr: 'Zone de travail utile', ar: 'مساحة العمل الفعلية' }, value: '3000 × 1500 mm' },
      { label: { fr: 'Puissance source fibre', ar: 'قدرة مصدر الليزر' }, value: '3000 W CW (MAX / Raycus)' },
      { label: { fr: 'Vitesse de positionnement', ar: 'سرعة التموضع' }, value: '120 m/min (1.5G)' },
      { label: { fr: 'Précision de répétabilité', ar: 'دقة التكرار' }, value: '±0,02 mm' },
      { label: { fr: 'Refroidissement', ar: 'نظام التبريد' }, value: 'Chiller industriel double circuit CWFL-3000' },
      { label: { fr: 'Garantie & Formation', ar: 'الضمان والتكوين' }, value: { fr: '12 mois + formation sur site incluse', ar: '12 شهراً مع تكوين ميداني شامل' } },
    ],
  },
  {
    id: 'fl-3015-6kw-rotary',
    slug: 'fiber-laser-mgi-lf3015-6000w-rotatif',
    sku: 'MGI-LF3015-6KR',
    category: 'fiber-laser',
    name: {
      fr: 'Fiber Laser MGI-LF3015 Rotary · 6000W Tôle & Tube',
      ar: 'ليزر فايبر MGI-LF3015 روتاري · 6000 واط صفائح وأنابيب',
    },
    shortSubtitle: {
      fr: 'Découpe tôle 3015 + axe rotatif tubes 6 m + double palette',
      ar: 'قص الصفائح 3015 + محور دوار للأنابيب 6 أمتار + طاولة مزدوجة',
    },
    powerHighlight: { fr: '6000W · Tôle & Tube', ar: '6000 واط · صفائح وأنابيب' },
    workingArea: '3000 × 1500 mm + Tube Ø220',
    power: '6000 W Haute Puissance',
    materials: {
      fr: 'Acier épais, Inox, Aluminium, Tubes carrés & ronds',
      ar: 'فولاذ سميك، إينوكس، ألمنيوم، أنابيب دائرية ومربعة',
    },
    maxThickness: {
      fr: 'Acier 25 mm · Inox 16 mm · Alu 14 mm',
      ar: 'فولاذ 25 مم · إينوكس 16 مم · ألمنيوم 14 مم',
    },
    recommendedUse: {
      fr: 'Production continue 24/7, sous-traitance industrielle & charpente',
      ar: 'الإنتاج المستمر، المناولة الصناعية والهياكل المعدنية',
    },
    precision: '±0,02 mm',
    electricalSupply: '380V Triphasé · 50 Hz',
    controlSystem: 'CypCut + TubePro Nesting 3D',
    basePriceMAD: 390000,
    image: SITE_CONFIG.assets.fiberLaser,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Plateforme hybride tôle et tube dédiée aux industriels à forte cadence. Le mandrin pneumatique auto-centreur usine tubes ronds, carrés et profilés jusqu’à 6 mètres en complément de la table tôle 3015.',
      ar: 'منصة صناعية هجينة لقص الصفائح والأنابيب مخصصة للمصانع ذات الإنتاجية العالية، مع ظرف هوائي ذاتي التمركز لقص الأنابيب حتى 6 أمتار.',
    },
    technicalSpecs: [
      { label: { fr: 'Format tôle & tube', ar: 'أبعاد الصفائح والأنابيب' }, value: '3000 × 1500 mm / Tubes 6000 mm' },
      { label: { fr: 'Puissance laser', ar: 'قدرة الليزر' }, value: '6000 W' },
      { label: { fr: 'Changement de table', ar: 'وقت تبديل الطاولة' }, value: '15 s (double palette)' },
      { label: { fr: 'Précision de positionnement', ar: 'دقة التموضع' }, value: '±0,02 mm' },
      { label: { fr: 'Logiciel Nesting', ar: 'برنامج التعشيش' }, value: 'CypNest + TubePro' },
      { label: { fr: 'Garantie & SAV', ar: 'الضمان وخدمة ما بعد البيع' }, value: { fr: '12 mois · Stock pièces Casablanca', ar: '12 شهراً · قطع غيار متوفرة بالدار البيضاء' } },
    ],
  },
  {
    id: 'cnc-1530-4t',
    slug: 'cnc-router-mgi-1530-4-tetes',
    sku: 'MGI-CNC1530-4T',
    category: 'cnc-router',
    name: {
      fr: 'CNC Router MGI-1530 · 4 Têtes 2D/3D',
      ar: 'راوتر CNC طراز MGI-1530 · 4 رؤوس 2D/3D',
    },
    shortSubtitle: {
      fr: 'Sculpture série, portes sculptées et panneaux MDF grand débit',
      ar: 'نحت الأبواب والألواح الخشبية و MDF بإنتاجية مضاعفة',
    },
    powerHighlight: { fr: '4 × 3,5 kW · Table 1530', ar: '4 × 3.5 كيلوواط · طاولة 1530' },
    workingArea: '1500 × 3000 × 250 mm',
    power: '4 × 3,5 kW Broches HQD Air',
    materials: {
      fr: 'Bois massif, MDF, Mélaminé, PVC, Alucobond',
      ar: 'خشب صلب، MDF، ميلامين، PVC، ألوكوبوند',
    },
    maxThickness: {
      fr: 'Course Z 250 mm (usinage 3D profond)',
      ar: 'عمق محور Z يصل إلى 250 مم للنحت ثلاثي الأبعاد',
    },
    recommendedUse: {
      fr: 'Menuiserie industrielle, portes sculptées, ameublement marocain',
      ar: 'النجارة الصناعية، الأبواب المنحوتة والأثاث الفاخر',
    },
    precision: '±0,05 mm',
    electricalSupply: '380V Triphasé',
    controlSystem: 'DSP NK105 / Syntec Industriel',
    basePriceMAD: 85000,
    image: SITE_CONFIG.assets.cncRouter,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Optimisée pour les ateliers de menuiserie et de décoration intérieure : ses 4 broches indépendantes permettent soit d’usiner 4 pièces identiques simultanément, soit d’enchaîner 4 outils différents sans arrêt manuel.',
      ar: 'مصممة لورشات النجارة والديكور الداخلي: تتيح الرؤوس الأربعة المستقلة تشغيل 4 قطع متطابقة في نفس الوقت أو التبديل الآلي بين 4 أدوات مختلفة دون توقف.',
    },
    technicalSpecs: [
      { label: { fr: 'Zone de travail', ar: 'مساحة العمل' }, value: '1500 × 3000 × 250 mm' },
      { label: { fr: 'Broches', ar: 'محركات القطع' }, value: '4 × 3,5 kW refroidies par air (18 000 tr/min)' },
      { label: { fr: 'Guidage linéaire', ar: 'سكك التوجيه' }, value: 'HIWIN Taïwan 25 mm + crémaillère hélicoïdale' },
      { label: { fr: 'Table de travail', ar: 'طاولة التثبيت' }, value: 'Mixte à dépression (vide) + rainures en T' },
      { label: { fr: 'Aspiration', ar: 'شفط النشارة' }, value: 'Double sac industriel 5,5 kW inclus' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + formation ArtCAM / Aspire', ar: '12 شهراً مع تكوين ArtCAM / Aspire' } },
    ],
  },
  {
    id: 'cnc-2030-75kw',
    slug: 'cnc-router-mgi-2030-grand-format-7-5kw',
    sku: 'MGI-CNC2030-75',
    category: 'cnc-router',
    name: {
      fr: 'CNC Router MGI-2030 Grand Format · 7,5 kW',
      ar: 'راوتر CNC طراز MGI-2030 مقاس كبير · 7.5 كيلوواط',
    },
    shortSubtitle: {
      fr: 'Table 2000×3000 mm haute vitesse bois, Alucobond et aluminium',
      ar: 'طاولة 2000×3000 مم عالية السرعة للخشب والألوكوبوند والألمنيوم',
    },
    powerHighlight: { fr: '7,5 kW · 2000×3000 mm', ar: '7.5 كيلوواط · 2000×3000' },
    workingArea: '2000 × 3000 × 280 mm',
    power: '7,5 kW Broche Haute Fréquence',
    materials: {
      fr: 'MDF, Bois massif, Alucobond, Corian, Aluminium',
      ar: 'MDF، خشب صلب، ألوكوبوند، كوريان، ألمنيوم',
    },
    maxThickness: {
      fr: 'Course Z 280 mm · 24 000 tr/min',
      ar: 'عمق Z يصل إلى 280 مم · 24000 دورة/دقيقة',
    },
    recommendedUse: {
      fr: 'Façades Alucobond, menuiserie grand format, découpe panneaux',
      ar: 'واجهات الألوكوبوند، النجارة وتقطيع الألواح الكبرى',
    },
    precision: '±0,04 mm',
    electricalSupply: '380V Triphasé',
    controlSystem: 'DSP A11 / NcStudio Industriel',
    basePriceMAD: 100000,
    image: SITE_CONFIG.assets.cncRouter,
    featured: false,
    inStockCasablanca: true,
    description: {
      fr: 'Machine CNC Router grand format 2000×3000 mm dotée d’une broche 7,5 kW à couple élevé et d’une table à vide multi-zones idéale pour les panneaux entiers MDF et façades composites Alucobond.',
      ar: 'آلة راوتر CNC بالمقاس الكبير 2000×3000 مم مجهزة بمحرك 7.5 كيلوواط وطاولة تفريغ متعددة المناطق لتقطيع الألواح الكاملة.',
    },
    technicalSpecs: [
      { label: { fr: 'Zone de travail', ar: 'مساحة العمل' }, value: '2000 × 3000 × 280 mm' },
      { label: { fr: 'Broche principale', ar: 'محرك القطع' }, value: '7,5 kW refroidie par air' },
      { label: { fr: 'Table à dépression', ar: 'طاولة التفريغ' }, value: '6 zones indépendantes + pompe 7,5 kW' },
      { label: { fr: 'Transmission', ar: 'نظام الحركة' }, value: 'Crémaillère hélicoïdale haute précision X/Y' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + formation sur site', ar: '12 شهراً مع التكوين الميداني' } },
    ],
  },
  {
    id: 'cnc-2030-atc',
    slug: 'cnc-router-mgi-2030-atc-9kw',
    sku: 'MGI-CNC2030-ATC',
    category: 'cnc-router',
    name: {
      fr: 'CNC Router MGI-2030 ATC · Changeur 12 Outils',
      ar: 'راوتر CNC طراز MGI-2030 ATC · تبديل آلي 12 أداة',
    },
    shortSubtitle: {
      fr: 'Nesting meubles, cuisine équipée et usinage aluminium continu',
      ar: 'تقطيع وتفريز المطابخ المجهزة والأثاث والألمنيوم بدون توقف',
    },
    powerHighlight: { fr: '9 kW ATC · Servo Yaskawa', ar: '9 كيلوواط ATC · سيرفو' },
    workingArea: '2000 × 3000 × 300 mm',
    power: '9 kW Broche ATC ISO30',
    materials: {
      fr: 'MDF, Contreplaqué, Corian, Alucobond, Aluminium',
      ar: 'MDF، خشب معاكس، كوريان، ألوكوبوند، ألمنيوم',
    },
    maxThickness: {
      fr: 'Course Z 300 mm · Broche 24 000 tr/min',
      ar: 'محور Z بارتفاع 300 مم · 24000 دورة/دقيقة',
    },
    recommendedUse: {
      fr: 'Cuisinistes, agencement hôtelier, panneaux de façade',
      ar: 'مصانع المطابخ، تجهيز الفنادق وواجهات المباني',
    },
    precision: '±0,03 mm',
    electricalSupply: '380V Triphasé',
    controlSystem: 'Syntec 60W-E avec palpeur d’outil',
    basePriceMAD: 135000,
    image: SITE_CONFIG.assets.cncRouter,
    featured: false,
    inStockCasablanca: true,
    description: {
      fr: 'Centre d’usinage Nesting haute productivité équipé d’un magasin linéaire 12 outils ISO30, pompe à vide sèche 7,5 kW et servomoteurs numériques pour une finition impeccable sur les grands panneaux.',
      ar: 'مركز تشغيل CNC بنظام التبديل الآلي لـ 12 أداة ISO30 ومضخة تفريغ 7.5 كيلوواط لتنفيذ مشاريع المطابخ والأثاث بدقة فائقة.',
    },
    technicalSpecs: [
      { label: { fr: 'Surface de travail', ar: 'مساحة العمل' }, value: '2000 × 3000 × 300 mm' },
      { label: { fr: 'Broche principale', ar: 'محرك القطع الرئيسي' }, value: '9 kW HQD/HSD ATC ISO30 (24 000 tr/min)' },
      { label: { fr: 'Magasin d’outils', ar: 'مخزن الأدوات' }, value: '12 positions linéaires automatiques' },
      { label: { fr: 'Pompe à vide', ar: 'مضخة التفريغ' }, value: '7,5 kW (6 zones indépendantes)' },
      { label: { fr: 'Contrôleur CNC', ar: 'وحدة التحكم' }, value: 'Syntec 60W-E Industriel' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + installation Casablanca & Maroc', ar: '12 شهراً مع التركيب في كافة المدن' } },
    ],
  },
  {
    id: 'co2-1325-150w',
    slug: 'laser-co2-mgi-1325-150w-pro',
    sku: 'MGI-CO2-1325',
    category: 'laser-co2',
    name: {
      fr: 'Laser CO2 MGI-1325 Pro · 150W RECI',
      ar: 'ليزر CO2 طراز MGI-1325 برو · 150 واط RECI',
    },
    shortSubtitle: {
      fr: 'Découpe plexiglas poli-flamme et signalétique grand format',
      ar: 'قص البليكسي بلمعان فوري وتصنيع اللوحات الإعلانية الكبيرة',
    },
    powerHighlight: { fr: '150W RECI · 1300×2500', ar: '150 واط RECI · 1300×2500' },
    workingArea: '1300 × 2500 mm',
    power: '150 W Tube RECI W6 (10 000 h)',
    materials: {
      fr: 'Plexiglas (PMMA), MDF, Bois, Cuir, Textile, Carton',
      ar: 'بليكسي (PMMA)، MDF، خشب، جلد، قماش، كرتون',
    },
    maxThickness: {
      fr: 'Plexiglas 20 mm · MDF 12 mm · Bois 15 mm',
      ar: 'بليكسي 20 مم · MDF 12 مم · خشب 15 مم',
    },
    recommendedUse: {
      fr: 'Enseignes lumineuses, PLV, maroquinerie, décoration laser',
      ar: 'اللافتات المضيئة، الإشهار، المصنوعات الجلدية والديكور',
    },
    precision: '±0,05 mm',
    electricalSupply: '220V Monophasé · 50 Hz',
    controlSystem: 'Ruida RDC6445G + Caméra CCD option',
    basePriceMAD: 90000,
    image: SITE_CONFIG.assets.laserCo2,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Idéale pour la publicité, la découpe d’acrylique grand format et les panneaux décoratifs. Optiques ZnSe américaines, refroidisseur CW-5200 inclus et table lames aluminium renforcées.',
      ar: 'مثالية لوكالات الإشهار وقص الأكريليك والألواح الزخرفية الكبيرة، مزودة بعدسات ZnSe عالية الجودة ومبرد صناعي CW-5200 مرفق.',
    },
    technicalSpecs: [
      { label: { fr: 'Surface de découpe', ar: 'مساحة القص' }, value: '1300 × 2500 mm' },
      { label: { fr: 'Tube laser CO2', ar: 'أنبوب الليزر' }, value: 'RECI W6 150W haute stabilité' },
      { label: { fr: 'Contrôleur', ar: 'نظام التحكم' }, value: 'Ruida RDC6445G (USB / Ethernet)' },
      { label: { fr: 'Refroidisseur', ar: 'المبرد المائي' }, value: 'S&A CW-5200 inclus' },
      { label: { fr: 'Logiciels supportés', ar: 'البرامج المتوافقة' }, value: 'RDWorks, LightBurn, CorelDRAW, AutoCAD' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois (hors consommables optiques)', ar: '12 شهراً مع دعم فني متواصل' } },
    ],
  },
  {
    id: 'co2-1390-100w',
    slug: 'laser-co2-mgi-1390-100w-gravure',
    sku: 'MGI-CO2-1390',
    category: 'laser-co2',
    name: {
      fr: 'Laser CO2 MGI-1390 · 100W Gravure & Découpe',
      ar: 'ليزر CO2 طراز MGI-1390 · 100 واط للنقش والقص',
    },
    shortSubtitle: {
      fr: 'Format polyvalent 1300×900 mm avec table motorisée nid d’abeille',
      ar: 'مقاس عملي 1300×900 مم بطاولة كهربائية للنقش الدقيق والهدايا',
    },
    powerHighlight: { fr: '100W RECI · 1300×900', ar: '100 واط · 1300×900' },
    workingArea: '1300 × 900 mm',
    power: '100 W Tube RECI W2',
    materials: {
      fr: 'Plexiglas, Cuir, Bois, Tissu, Papier, Verre gravé',
      ar: 'بليكسي، جلد، خشب، قماش، ورق ونقش الزجاج',
    },
    maxThickness: {
      fr: 'Plexiglas 15 mm · MDF 8 mm',
      ar: 'بليكسي 15 مم · MDF 8 مم',
    },
    recommendedUse: {
      fr: 'Ateliers créatifs, maroquinerie, cadeaux d’affaires et gravure',
      ar: 'ورشات الإشهار، الصناعة الجلدية، الهدايا المؤسساتية والنقش',
    },
    precision: '±0,04 mm',
    electricalSupply: '220V Monophasé · 50 Hz',
    controlSystem: 'Ruida RDC6445G + Axe rotatif verres/bouteilles',
    basePriceMAD: 52000,
    image: SITE_CONFIG.assets.laserCo2,
    featured: false,
    inStockCasablanca: true,
    description: {
      fr: 'Format compact très rentable pour la gravure rapide et la découpe d’acrylique, bois fin et cuir. Livré complet avec refroidisseur CW-5000, extracteur fumées et pompe à air.',
      ar: 'حجم عملي وعالي المردودية للنقش السريع وقص الأكريليك والخشب والجلد، يسلم كاملاً مع المبرد وشافط الأدخنة ومضخة الهواء.',
    },
    technicalSpecs: [
      { label: { fr: 'Surface de travail', ar: 'مساحة العمل' }, value: '1300 × 900 mm' },
      { label: { fr: 'Puissance tube', ar: 'قدرة الأنبوب' }, value: '100 W RECI W2' },
      { label: { fr: 'Table Z motorisée', ar: 'طاولة كهربائية' }, value: 'Course 200 mm + double plateau (lames + nid d’abeille)' },
      { label: { fr: 'Refroidisseur', ar: 'المبرد' }, value: 'CW-5000 inclus' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + formation LightBurn/RDWorks', ar: '12 شهراً مع تكوين كامل' } },
    ],
  },
  {
    id: 'plasma-1530-hd',
    slug: 'cnc-plasma-mgi-1530-hd-120a',
    sku: 'MGI-PL1530-120A',
    category: 'cnc-plasma',
    name: {
      fr: 'CNC Plasma MGI-1530 HD · 120A THC',
      ar: 'بلازما CNC طراز MGI-1530 HD · 120 أمبير',
    },
    shortSubtitle: {
      fr: 'Découpe tôles acier fortes épaisseurs + bac à eau & THC auto',
      ar: 'قص الصفائح الفولاذية السميكة مع حوض مائي وضبط تلقائي للشعلة',
    },
    powerHighlight: { fr: '120A · Acier jusqu’à 25 mm', ar: '120 أمبير · فولاذ حتى 25 مم' },
    workingArea: '1500 × 3000 mm',
    power: 'Générateur 120A (Hypertherm / Huayuan)',
    materials: {
      fr: 'Acier noir, Acier galvanisé, Inox, Aluminium',
      ar: 'حديد أسود، حديد مجلفن، إينوكس، ألمنيوم',
    },
    maxThickness: {
      fr: 'Perçage 20 mm · Séparation 28 mm',
      ar: 'ثقب حتى 20 مم · قطع حتى 28 مم',
    },
    recommendedUse: {
      fr: 'Ferronnerie d’art, portails, charpente métallique, BTP',
      ar: 'الحدادة الفنية، الأبواب المعدنية، الهياكل الحديدية والبناء',
    },
    precision: '±0,2 mm',
    electricalSupply: '380V Triphasé · 50 Hz',
    controlSystem: 'Starfire SF-2100C + THC Automatique',
    basePriceMAD: 110000,
    image: SITE_CONFIG.assets.cncPlasma,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Table plasma robuste à bac à eau anti-fumées avec régulation automatique de hauteur de torche (THC) et détecteur anti-collision magnétique. Rentabilité immédiate pour la ferronnerie et la construction métallique.',
      ar: 'طاولة بلازما صناعية قوية مزودة بحوض مائي للحد من الأدخنة ونظام THC للتحكم التلقائي في ارتفاع الشعلة وحماية مغناطيسية ضد التصادم.',
    },
    technicalSpecs: [
      { label: { fr: 'Zone utile', ar: 'مساحة العمل' }, value: '1500 × 3000 mm' },
      { label: { fr: 'Source plasma', ar: 'مولد البلازما' }, value: '120A Industriel (Option Hypertherm Powermax)' },
      { label: { fr: 'Régulation THC', ar: 'نظام ضبط الارتفاع' }, value: 'Automatique par tension d’arc' },
      { label: { fr: 'Table de coupe', ar: 'طاولة القص' }, value: 'Caillebotis acier lourd avec bac à eau' },
      { label: { fr: 'Logiciel FAO', ar: 'برنامج التشغيل' }, value: 'FastCAM / SheetCAM avec bibliothèque DXF' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + formation complète', ar: '12 شهراً مع تكوين شامل للمشغلين' } },
    ],
  },
  {
    id: 'wood-panel-3200',
    slug: 'scie-format-mgi-wb3200-precision',
    sku: 'MGI-WB3200',
    category: 'machines-bois',
    name: {
      fr: 'Scie à Format MGI-WB3200 · Chariot 3,2 m',
      ar: 'منشار ألواح MGI-WB3200 · عربة 3.2 متر',
    },
    shortSubtitle: {
      fr: 'Débit de panneaux sans éclat avec inciseur indépendant 1,1 kW',
      ar: 'تقطيع الألواح بدقة عالية بدون تشقق مع قرص تحزيز مستقل',
    },
    powerHighlight: { fr: '5,5 kW + Inciseur · 3200 mm', ar: '5.5 كيلوواط + محزز · 3200 مم' },
    workingArea: 'Chariot 3200 × 410 mm',
    power: '5,5 kW + 1,1 kW Inciseur',
    materials: {
      fr: 'Mélaminé, MDF, Stratifié, Contreplaqué, Bois massif',
      ar: 'ميلامين، MDF، فورمايكا، خشب معاكس وخشب صلب',
    },
    maxThickness: {
      fr: 'Hauteur de coupe 105 mm à 90° · 75 mm à 45°',
      ar: 'ارتفاع قص 105 مم بزاوية 90° و 75 مم بزاوية 45°',
    },
    recommendedUse: {
      fr: 'Ateliers de menuiserie moderne, fabrication de dressings & cuisines',
      ar: 'ورشات النجارة العصرية، صناعة الخزائن والمطابخ',
    },
    precision: '±0,1 mm',
    electricalSupply: '380V Triphasé',
    controlSystem: 'Affichage digital inclinaison & guide parallèle',
    basePriceMAD: 64000,
    image: SITE_CONFIG.assets.woodMachine,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Chariot aluminium anodisé sur barres acier trempé rectifié garantissant un coulissement fluide sans jeu. Inclinaison motorisée de la lame 0°–45° avec lecture numérique pour des coupes d’onglet parfaites.',
      ar: 'عربة ألمنيوم مؤكسد على قضبان فولاذية مقساة تضمن انزلاقاً سلساً ودقة ثابتة، مع إمالة آلية للشفرة من 0 إلى 45 درجة بشاشة رقمية.',
    },
    technicalSpecs: [
      { label: { fr: 'Longueur chariot', ar: 'طول العربة' }, value: '3200 mm' },
      { label: { fr: 'Moteur principal', ar: 'المحرك الرئيسي' }, value: '5,5 kW (4000 / 5000 tr/min)' },
      { label: { fr: 'Moteur inciseur', ar: 'محرك التحزيز' }, value: '1,1 kW (8000 tr/min)' },
      { label: { fr: 'Inclinaison lame', ar: 'إمالة الشفرة' }, value: '0° à 45° avec afficheur digital' },
      { label: { fr: 'Poids net', ar: 'الوزن الصافي' }, value: '820 kg (bâti fonte stabilisé)' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + mise en service', ar: '12 شهراً مع التركيب والتشغيل' } },
    ],
  },
  {
    id: 'wood-edgebander-eb500',
    slug: 'plaqueuse-chants-automatique-mgi-eb500',
    sku: 'MGI-EB500',
    category: 'machines-bois',
    name: {
      fr: 'Plaqueuse de Chants Automatique MGI-EB500',
      ar: 'آلة تلصيق الحواف الأوتوماتيكية MGI-EB500',
    },
    shortSubtitle: {
      fr: 'Pré-fraisage, encollage, coupe en bout, affleurage et polissage',
      ar: 'تحضير الحافة، التلصيق، القطع الطرفي، التشذيب والتلميع المتكامل',
    },
    powerHighlight: { fr: '5 Fonctions · 14 m/min', ar: '5 وظائف · 14 م/دقيقة' },
    workingArea: 'Épaisseur panneau 10 – 60 mm',
    power: '9,8 kW Triphasé',
    materials: {
      fr: 'Chants PVC, ABS, Mélaminé, Placage bois 0,4 à 3 mm',
      ar: 'شرائط PVC، ABS، ميلامين وقشرة الخشب من 0.4 إلى 3 مم',
    },
    maxThickness: {
      fr: 'Chants 0,4 – 3 mm · Panneau 60 mm',
      ar: 'سمك الشريط 0.4 إلى 3 مم · الألواح حتى 60 مم',
    },
    recommendedUse: {
      fr: 'Fabricants de cuisines, dressings et mobilier de bureau',
      ar: 'مصانع المطابخ، غرف الملابس وأثاث المكاتب',
    },
    precision: 'Finition sans joint visible',
    electricalSupply: '380V Triphasé + Air 6 bar',
    controlSystem: 'Écran tactile PLC industriel',
    basePriceMAD: 95000,
    image: SITE_CONFIG.assets.woodMachine,
    featured: false,
    inStockCasablanca: true,
    description: {
      fr: 'Plaqueuse de chants industrielle complète avec bac à colle téflonné à chauffe rapide, unité de coupe en bout haute fréquence, affleurage haut/bas, raclage de colle et brosses de polissage.',
      ar: 'آلة تلصيق حواف صناعية متكاملة مع حوض غراء سريع التسخين، وحدة قص طرفي وتشذيب مزدوج وكشط وتلميع نهائي.',
    },
    technicalSpecs: [
      { label: { fr: 'Vitesse d’avance', ar: 'سرعة التمرير' }, value: '12 – 16 m/min' },
      { label: { fr: 'Épaisseur chants', ar: 'سمك شريط الحافة' }, value: '0,4 à 3 mm' },
      { label: { fr: 'Épaisseur panneaux', ar: 'سمك الألواح' }, value: '10 à 60 mm' },
      { label: { fr: 'Puissance totale', ar: 'القدرة الإجمالية' }, value: '9,8 kW' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + mise en route atelier', ar: '12 شهراً مع التركيب والتكوين' } },
    ],
  },
  {
    id: 'press-brake-125t',
    slug: 'presse-plieuse-hydraulique-cnc-mgi-125t-3200',
    sku: 'MGI-PB125-3200',
    category: 'machines-outils',
    name: {
      fr: 'Presse Plieuse Hydraulique CNC MGI-125T / 3200',
      ar: 'مكبس ثني الصفائح الهيدروليكي CNC · 125 طن / 3200 مم',
    },
    shortSubtitle: {
      fr: 'Pliage tôlerie industrielle 125 tonnes · Longueur 3200 mm · CNC DA53T',
      ar: 'ثني الصفائح الصناعية بقوة 125 طن وطول 3200 مم بتحكم رقمي',
    },
    powerHighlight: { fr: '125 Tonnes · 3200 mm', ar: '125 طن · 3200 مم' },
    workingArea: 'Longueur pliage 3200 mm',
    power: '11 kW Hydraulique Rexroth',
    materials: {
      fr: 'Tôle acier carbone, Inox, Aluminium, Galva',
      ar: 'صفائح الفولاذ، الإينوكس، الألمنيوم والحديد المجلفن',
    },
    maxThickness: {
      fr: 'Pliage acier jusqu’à 6 mm sur 3,2 m',
      ar: 'ثني الفولاذ حتى 6 مم على طول 3.2 متر',
    },
    recommendedUse: {
      fr: 'Tôlerie fine & industrielle, armoires électriques, bennes, BTP',
      ar: 'صناعة الصفائح، الخزائن الكهربائية، الهياكل والمعدات',
    },
    precision: '±0,02 mm (butée arrière motorisée)',
    electricalSupply: '380V Triphasé · 50 Hz',
    controlSystem: 'Delem DA-53T / Cybelec CNC (Y1/Y2/X/R)',
    basePriceMAD: 170000,
    image: SITE_CONFIG.assets.pressConcrete,
    featured: true,
    inStockCasablanca: true,
    description: {
      fr: 'Presse plieuse synchronisée électro-hydraulique équipée de vannes proportionnelles Bosch Rexroth, bombage compensé de table et outillage segmenté trempé. Parfaite en duo avec nos découpes Fiber Laser.',
      ar: 'مكبس ثني هيدروليكي متزامن مجهز بصمامات Bosch Rexroth ونظام تحكم رقمي دقيق، يشكّل ثنائياً مثالياً مع آلات الليزر فايبر.',
    },
    technicalSpecs: [
      { label: { fr: 'Force nominale', ar: 'قوة الثني' }, value: '125 Tonnes (1250 kN)' },
      { label: { fr: 'Longueur utile', ar: 'طول الثني' }, value: '3200 mm' },
      { label: { fr: 'Commande CNC', ar: 'نظام التحكم' }, value: 'Delem DA-53T tactile 2D' },
      { label: { fr: 'Hydraulique', ar: 'النظام الهيدروليكي' }, value: 'Bosch Rexroth Allemagne' },
      { label: { fr: 'Sécurité', ar: 'الأمان' }, value: 'Barrières immatérielles optiques CE' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + installation & formation', ar: '12 شهراً مع التركيب والتكوين' } },
    ],
  },
  {
    id: 'beton-proline-400',
    slug: 'ligne-beton-mgi-polybloc-400',
    sku: 'MGI-CB400',
    category: 'machines-beton',
    name: {
      fr: 'Ligne Préfabriqué Béton MGI-Polybloc 400 Pro',
      ar: 'خط إنتاج البلوك والخرسانة MGI-Polybloc 400',
    },
    shortSubtitle: {
      fr: 'Presse vibrante hydraulique agglos, hourdis, pavés et bordures',
      ar: 'مكبس هيدروليكي اهتزازي للبلوك، الهوردي، البافيه والأرصفة',
    },
    powerHighlight: { fr: 'PLC Siemens · 6000 blocs/8h', ar: 'PLC سيمنس · 6000 وحدة/8س' },
    workingArea: 'Palette 900 × 680 mm',
    power: '24 kW Hydraulique + Vibration synchrone',
    materials: {
      fr: 'Agglos creux, Hourdis, Pavés autobloquants, Bordures',
      ar: 'بلوك مجوف، هوردي، بافيه متشابك، أرصفة طرقية',
    },
    maxThickness: {
      fr: 'Cycle 18 – 22 s · Compression 60 kN',
      ar: 'دورة إنتاج 18 إلى 22 ثانية · ضغط 60 كيلونيوتن',
    },
    recommendedUse: {
      fr: 'Unités de préfabrication BTP et chantiers d’infrastructure',
      ar: 'مصانع مواد البناء ومشاريع البنية التحتية',
    },
    precision: 'Haute densité vibrée',
    electricalSupply: '380V Triphasé · Armoire Siemens PLC',
    controlSystem: 'Automate Siemens + Écran tactile HMI',
    basePriceMAD: 170000,
    image: SITE_CONFIG.assets.pressConcrete,
    featured: false,
    inStockCasablanca: true,
    description: {
      fr: 'Unité complète incluant malaxeur planétaire, convoyeur à bande et presse vibrante hydraulique à moules interchangeables traités par cémentation. Accompagnement clé en main sur votre terrain partout au Maroc.',
      ar: 'وحدة إنتاج متكاملة تشمل الخلاط والحزام الناقل والمكبس الهيدروليكي بقوالب فولاذية معالجة حرارياً، مع تركيب وتشغيل كامل في موقعكم.',
    },
    technicalSpecs: [
      { label: { fr: 'Capacité journalière', ar: 'الطاقة الإنتاجية اليومية' }, value: '5 500 – 6 500 blocs (20×20×40) / 8h' },
      { label: { fr: 'Automatisme', ar: 'التحكم الآلي' }, value: 'Siemens S7 PLC + HMI tactile' },
      { label: { fr: 'Force de vibration', ar: 'قوة الاهتزاز' }, value: '60 kN double table synchrone' },
      { label: { fr: 'Moules inclus', ar: 'القوالب المرفقة' }, value: '2 moules sur mesure en acier anti-usure' },
      { label: { fr: 'Puissance installée', ar: 'القدرة الكهربائية' }, value: '24 kW Triphasé' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + ingénieur de mise en route', ar: '12 شهراً مع مهندس تشغيل ميداني' } },
    ],
  },
  {
    id: 'vmc-850-cnc',
    slug: 'centre-usinage-metal-mgi-vmc850',
    sku: 'MGI-VMC850',
    category: 'machines-outils',
    name: {
      fr: 'Centre d’Usinage Métal MGI-VMC850 · 3 Axes',
      ar: 'مركز تشغيل المعادن CNC طراز MGI-VMC850',
    },
    shortSubtitle: {
      fr: 'Fraisage, perçage et taraudage rigide moules & pièces',
      ar: 'تفريز وثقب وتسنين المعادن والقوالب الصناعية بدقة ميكرونية',
    },
    powerHighlight: { fr: 'BT40 · Magasin 24 Outils', ar: 'BT40 · مخزن 24 أداة' },
    workingArea: '850 × 550 × 550 mm',
    power: '11 kW Broche BT40 (10 000 tr/min)',
    materials: {
      fr: 'Acier traité, Aluminium aéronautique, Inox, Bronze, Fonte',
      ar: 'فولاذ مقسى، ألمنيوم صناعي، إينوكس، برونز وحديد زهر',
    },
    maxThickness: {
      fr: 'Charge table 600 kg · Précision ±0,005 mm',
      ar: 'حمولة طاولة 600 كغ · دقة ±0.005 مم',
    },
    recommendedUse: {
      fr: 'Mécanique de précision, moulistes, sous-traitance automobile',
      ar: 'الميكانيك الدقيقة، صناعة القوالب ومناولة قطاع السيارات',
    },
    precision: '±0,005 mm',
    electricalSupply: '380V Triphasé · 50 Hz',
    controlSystem: 'FANUC 0i-MF / Siemens 828D',
    basePriceMAD: 300000,
    image: SITE_CONFIG.assets.pressConcrete,
    featured: false,
    inStockCasablanca: false,
    description: {
      fr: 'Structure en fonte Meehanite à nervures en chevron offrant une rigidité maximale en ébauche comme en finition. Changeur d’outils à bras 24 positions et arrosage centre broche en option.',
      ar: 'هيكل من حديد الزهر Meehanite لامتصاص الاهتزازات، مزود بمبدل أدوات سريع لـ 24 أداة ونظام تحكم FANUC أو Siemens للميكانيك الدقيقة.',
    },
    technicalSpecs: [
      { label: { fr: 'Courses X / Y / Z', ar: 'مسارات X / Y / Z' }, value: '850 / 550 / 550 mm' },
      { label: { fr: 'Cône broche', ar: 'مخروط العمود' }, value: 'BT40 · 10 000 tr/min (11 kW)' },
      { label: { fr: 'Changeur d’outils', ar: 'مبدل الأدوات' }, value: '24 outils à bras (1,8 s outil à outil)' },
      { label: { fr: 'Commande numérique', ar: 'التحكم الرقمي' }, value: 'FANUC 0i-MF Plus / Siemens 828D' },
      { label: { fr: 'Précision', ar: 'الدقة الهندسية' }, value: '±0,005 mm' },
      { label: { fr: 'Garantie', ar: 'الضمان' }, value: { fr: '12 mois + mise en géométrie sur site', ar: '12 شهراً مع المعايرة الهندسية بالموقع' } },
    ],
  },
  {
    id: 'fl-6020-12kw',
    slug: 'fiber-laser-mgi-lf6020-12kw-grand-format',
    sku: 'MGI-LF6020-12K',
    category: 'fiber-laser',
    name: {
      fr: 'Fiber Laser MGI-LF6020 · 12 kW Grand Format',
      ar: 'ليزر فايبر MGI-LF6020 · 12 كيلوواط مقاس كبير',
    },
    shortSubtitle: {
      fr: 'Ligne lourde 6 × 2 m haute puissance sur configuration',
      ar: 'خط قص فائق القدرة 6 × 2 متر حسب المواصفات الصناعية',
    },
    powerHighlight: { fr: '12 000W · 6000 × 2000 mm', ar: '12000 واط · 6000 × 2000 مم' },
    workingArea: '6000 × 2000 mm',
    power: '12 000 W Source Industrielle',
    materials: {
      fr: 'Acier lourd jusqu’à 40 mm, Inox 35 mm, Aluminium 30 mm',
      ar: 'فولاذ سميك حتى 40 مم، إينوكس 35 مم، ألمنيوم 30 مم',
    },
    maxThickness: {
      fr: 'Acier 40 mm · Inox 35 mm · Alu 30 mm',
      ar: 'فولاذ 40 مم · إينوكس 35 مم · ألمنيوم 30 مم',
    },
    recommendedUse: {
      fr: 'Construction navale, charpente lourde, industrie ferroviaire & énergie',
      ar: 'الصناعات الثقيلة، الهياكل الكبرى وقطاع الطاقة',
    },
    precision: '±0,02 mm',
    electricalSupply: '380V Triphasé Haute Puissance',
    controlSystem: 'FSCUT 8000 Bus EtherCAT + Tête BOCI',
    basePriceMAD: null,
    image: SITE_CONFIG.assets.fiberLaser,
    featured: false,
    inStockCasablanca: false,
    description: {
      fr: 'Configuration sur mesure pour les sites industriels de grande capacité : biseautage 3D en option, chargement automatisé par tour de tôles et aspiration filtrante multi-zones.',
      ar: 'تجهيز صناعي مخصص للمصانع الكبرى مع إمكانية القص المائل ثلاثي الأبعاد ونظام التحميل الآلي للألواح والشفط المركزي.',
    },
    technicalSpecs: [
      { label: { fr: 'Zone de coupe', ar: 'مساحة القص' }, value: '6000 × 2000 mm (extensible 12 m)' },
      { label: { fr: 'Puissance fibre', ar: 'قدرة المصدر' }, value: '12 000 W (options 15 kW / 20 kW)' },
      { label: { fr: 'Tête de coupe', ar: 'رأس القص' }, value: 'BOCI BLT642H anti-collision & capteurs thermiques' },
      { label: { fr: 'Commande', ar: 'وحدة التحكم' }, value: 'FSCUT 8000 EtherCAT' },
      { label: { fr: 'Intégration', ar: 'التركيب' }, value: { fr: 'Étude d’implantation et génie électrique inclus', ar: 'دراسة هندسية وتركيب متكامل بالمصنع' } },
      { label: { fr: 'Tarification', ar: 'التسعير' }, value: { fr: 'Prix sur demande selon options', ar: 'السعر عند الطلب حسب التجهيزات' } },
    ],
  },
];

export const USED_MACHINES: UsedMachine[] = [
  {
    id: 'occ-cnc-1530',
    sku: 'MGI-OCC-1530',
    year: 2024,
    hoursUsed: '940 h',
    name: {
      fr: 'CNC Router 1530 · Broche 6 kW Air — Révisé Showroom',
      ar: 'راوتر CNC 1530 · محرك 6 كيلوواط — مستعمل ومفحوص',
    },
    condition: { fr: 'Très bon état · Contrôlé Casablanca', ar: 'حالة ممتازة · مفحوص بالدار البيضاء' },
    workingArea: '1500 × 3000 mm',
    power: '6 kW HQD Air + Pompe à vide',
    warranty: { fr: 'Garantie atelier 6 mois incluse', ar: 'ضمان ورشة لمدة 6 أشهر' },
    basePriceMAD: 62000,
    image: SITE_CONFIG.assets.cncRouter,
    inspectionPoints: [
      { fr: 'Géométrie rails HIWIN vérifiée au comparateur', ar: 'فحص ومعايرة سكك HIWIN بالكامل' },
      { fr: 'Roulements broche & variateur testés en charge', ar: 'اختبار المحرك ومغير السرعة تحت الحمل' },
      { fr: 'Visible et testable immédiatement à Casablanca', ar: 'جاهز للمعاينة والتجربة الفورية بالدار البيضاء' },
    ],
  },
  {
    id: 'occ-plasma-1530',
    sku: 'MGI-OCC-PL1530',
    year: 2023,
    hoursUsed: '1 380 h',
    name: {
      fr: 'CNC Plasma 1530 · Générateur 100A + THC',
      ar: 'بلازما CNC 1530 · مولد 100 أمبير + THC',
    },
    condition: { fr: 'Révisé · Kit consommables neuf offert', ar: 'مجدد · مع طقم مستهلكات جديد' },
    workingArea: '1500 × 3000 mm',
    power: '100A Triphasé · Acier jusqu’à 18 mm',
    warranty: { fr: 'Garantie atelier 6 mois incluse', ar: 'ضمان ورشة لمدة 6 أشهر' },
    basePriceMAD: 74000,
    image: SITE_CONFIG.assets.cncPlasma,
    inspectionPoints: [
      { fr: 'Torche neuve + faisceau remplacé en atelier', ar: 'شعلة جديدة وتجديد كامل للأسلاك' },
      { fr: 'Carte THC calibrée sur tôle 6 mm et 12 mm', ar: 'معايرة نظام THC على صفائح 6 و 12 مم' },
      { fr: 'Livraison & formation opérateur incluses', ar: 'التوصيل وتكوين المشغل مشمولان' },
    ],
  },
  {
    id: 'occ-co2-1325',
    sku: 'MGI-OCC-CO2',
    year: 2024,
    hoursUsed: '610 h',
    name: {
      fr: 'Laser CO2 1325 · Tube RECI 130W Neuf + CW-5200',
      ar: 'ليزر CO2 طراز 1325 · أنبوب RECI 130 واط جديد + مبرد',
    },
    condition: { fr: 'Comme neuf · Tube & miroirs neufs', ar: 'شبه جديد · أنبوب ومرايا جديدة' },
    workingArea: '1300 × 2500 mm',
    power: '130 W RECI Neuf + Chiller CW-5200',
    warranty: { fr: 'Garantie 6 mois + formation incluse', ar: 'ضمان 6 أشهر مع التكوين' },
    basePriceMAD: 65000,
    image: SITE_CONFIG.assets.laserCo2,
    inspectionPoints: [
      { fr: 'Tube laser RECI et optiques ZnSe remplacés à neuf', ar: 'استبدال أنبوب الليزر والعدسات بقطع جديدة' },
      { fr: 'Alignement faisceau vérifié sur toute la table', ar: 'ضبط مسار الشعاع على كامل مساحة الطاولة' },
      { fr: 'Disponible immédiatement au Showroom Casablanca', ar: 'متوفر فوراً بقاعة العرض بالدار البيضاء' },
    ],
  },
];

export const CNC_NEWS_ARTICLES: CncNewsArticle[] = [
  ...IMPORTED_NEWS,
  {
    id: 'news-fiber-vs-plasma',
    slug: 'fiber-laser-vs-cnc-plasma-maroc',
    date: '2026-11-18',
    readTime: { fr: '4 min de lecture', ar: '4 دقائق قراءة' },
    tag: { fr: 'Guide Métallurgie', ar: 'دليل المعادن' },
    title: {
      fr: 'Fiber Laser 3000W vs CNC Plasma 120A : quel choix pour votre atelier ?',
      ar: 'ليزر فايبر 3000 واط مقابل بلازما CNC 120 أمبير: أيهما أنسب لورشتك؟',
    },
    excerpt: {
      fr: 'Comparatif chiffré des vitesses de coupe, précision, consommation gaz/électricité et retour sur investissement au Maroc.',
      ar: 'مقارنة رقمية لسرعة القص، الدقة، تكلفة التشغيل واسترجاع الاستثمار في السوق المغربي.',
    },
    image: SITE_CONFIG.assets.fiberLaser,
    content: [
      {
        fr: 'Pour les épaisseurs de 1 à 10 mm en acier, inox ou aluminium, le Fiber Laser 3000W offre une précision de ±0,02 mm et une arête prête à peindre sans meulage. Sa vitesse 4 à 6 fois supérieure réduit drastiquement le coût pièce dès que votre volume dépasse 20 tôles par semaine.',
        ar: 'للسمك بين 1 و 10 مم في الفولاذ أو الإينوكس أو الألمنيوم، يوفر ليزر الفايبر 3000 واط دقة ±0.02 مم وحافة نظيفة جاهزة للطلاء دون تجليخ، بسرعة تفوق البلازما بأربع إلى ست مرات.',
      },
      {
        fr: 'Le CNC Plasma 120A reste imbattable en ticket d’entrée pour les ateliers de charpente métallique, ferronnerie et tôles épaisses (10 à 25 mm) où la tolérance de ±0,2 mm suffit amplement. Nos ingénieurs à Casablanca réalisent une simulation gratuite de rentabilité sur vos plans DXF.',
        ar: 'أما البلازما CNC 120 أمبير فيبقى الخيار الأوفر تكلفة لورشات الهياكل الحديدية والصفائح السميكة من 10 إلى 25 مم. يقدم مهندسونا بالدار البيضاء دراسة جدوى مجانية انطلاقاً من ملفاتكم.',
      },
    ],
  },
  {
    id: 'news-cnc-maintenance',
    slug: 'entretien-preventif-cnc-router-bois',
    date: '2026-10-29',
    readTime: { fr: '3 min de lecture', ar: '3 دقائق قراءة' },
    tag: { fr: 'Maintenance & SAV', ar: 'الصيانة وخدمة ما بعد البيع' },
    title: {
      fr: '5 gestes préventifs pour doubler la durée de vie de votre CNC Router',
      ar: '5 خطوات وقائية لمضاعفة العمر الافتراضي لآلة راوتر CNC',
    },
    excerpt: {
      fr: 'Graissage des rails HIWIN, nettoyage des pinces ER32, aspiration et contrôle électrique : la routine de nos techniciens Casablanca.',
      ar: 'تشحيم السكك، تنظيف القابض ER32، شفط الغبار ومراقبة التيار: التوصيات العملية لفريق الدار البيضاء.',
    },
    image: SITE_CONFIG.assets.cncRouter,
    content: [
      {
        fr: 'Une broche HQD/HSD et des guides linéaires HIWIN peuvent fonctionner plus de 8 ans sans perte de précision à condition de respecter une routine simple : soufflage quotidien des poussières de MDF, graissage hebdomadaire des chariots et crémaillères, et vérification du serrage des pinces ER32.',
        ar: 'يمكن لمحركات القطع وسكك التوجيه العمل لأكثر من 8 سنوات بنفس الدقة عبر روتين بسيط: تنظيف غبار MDF يومياً، تشحيم السكك أسبوعياً، وفحص إحكام أدوات القطع.',
      },
      {
        fr: 'Un stabilisateur triphasé adapté et une mise à la terre conforme protègent l’onduleur et le contrôleur DSP/Syntec contre les micro-coupures. En cas de doute, notre SAV de Casablanca intervient en diagnostic immédiat.',
        ar: 'كما يحمي منظم الجهد الثلاثي والتأريض السليم وحدة التحكم من تقلبات الكهرباء. ويبقى فريق الصيانة بالدار البيضاء رهن إشارتكم للتشخيص السريع.',
      },
    ],
  },
  {
    id: 'news-co2-acrylic',
    slug: 'reglages-laser-co2-decoupe-plexiglas-poli-flamme',
    date: '2026-10-05',
    readTime: { fr: '3 min de lecture', ar: '3 دقائق قراءة' },
    tag: { fr: 'Signalétique & CO2', ar: 'الإشهار وليزر CO2' },
    title: {
      fr: 'Obtenir une découpe Plexiglas 15 mm « poli-flamme » sur Laser CO2 150W',
      ar: 'كيف تحصل على قص بليكسي 15 مم بلمعان فوري على ليزر CO2 150 واط',
    },
    excerpt: {
      fr: 'Température du chiller CW-5200, distance focale de la lentille ZnSe et débit d’air : les bons paramètres en atelier.',
      ar: 'درجة حرارة المبرد CW-5200، البعد البؤري للعدسة وتدفق الهواء: الإعدادات المثلى للورشات.',
    },
    image: SITE_CONFIG.assets.laserCo2,
    content: [
      {
        fr: 'Pour un chant parfaitement transparent sur PMMA coulé 10 à 15 mm, maintenez le refroidisseur CW-5200 entre 18 °C et 21 °C, utilisez une lentille focale 63,5 mm ou 101,6 mm et réduisez légèrement l’assistance d’air afin d’éviter le blanchiment du bord.',
        ar: 'للحصول على حافة شفافة ولامعة على البليكسي بسمك 10 إلى 15 مم، حافظ على حرارة المبرد CW-5200 بين 18 و 21 درجة مئوية مع عدسة بؤرية مناسبة وضغط هواء معتدل.',
      },
      {
        fr: 'Vérifiez la propreté des 3 miroirs et de la lentille ZnSe chaque semaine. Tous nos consommables optiques sont tenus en stock permanent à Casablanca.',
        ar: 'احرص على تنظيف المرايا والعدسة أسبوعياً، وجميع قطع الغيار البصرية متوفرة دائماً في مخزون الدار البيضاء.',
      },
    ],
  },
  {
    id: 'news-leasing-maroc',
    slug: 'financement-leasing-machines-industrielles-maroc',
    date: '2026-09-19',
    readTime: { fr: '4 min de lecture', ar: '4 دقائق قراءة' },
    tag: { fr: 'Financement B2B', ar: 'تمويل المقاولات' },
    title: {
      fr: 'Financer votre machine CNC ou Fiber Laser par Leasing ou financement participatif',
      ar: 'تمويل آلات CNC وليزر الفايبر عبر الإيجار التمويلي أو التمويل التشاركي',
    },
    excerpt: {
      fr: 'Comment préparer un dossier proforma accepté rapidement par les banques et sociétés de crédit-bail au Maroc.',
      ar: 'كيف تجهز ملف الفاتورة الأولية Proforma لقبول سريع لدى الأبناك وشركات التمويل بالمغرب.',
    },
    image: SITE_CONFIG.assets.pressConcrete,
    content: [
      {
        fr: 'Maroc Génération Industrie accompagne les PME et ateliers dans la constitution du dossier technique : devis proforma normalisé, fiches techniques détaillées, attestation de garantie 12 mois et calendrier de livraison/installation.',
        ar: 'ترافق Maroc Génération Industrie المقاولات والورشات في إعداد الملف التقني الكامل: فاتورة أولية رسمية، بطاقات تقنية مفصلة، شهادة ضمان 12 شهراً وجدول التركيب.',
      },
      {
        fr: 'Grâce à notre configurateur Proforma en ligne ou sur WhatsApp (+212 719-242064), vous recevez un document officiel prêt à déposer auprès de votre banque ou organisme de leasing sous 24h.',
        ar: 'عبر نموذج الفاتورة الأولية بالموقع أو عبر واتساب (+212 719-242064)، تتوصل بملف رسمي جاهز للإيداع البنكي خلال 24 ساعة.',
      },
    ],
  },
];

export const ACCESSORIES: AccessoryItem[] = IMPORTED_ACCESSORIES;

const _LEGACY_ACCESSORIES: AccessoryItem[] = [
  {
    id: 'acc-raytools',
    category: 'laser',
    name: { fr: 'Tête de coupe Fiber Laser Auto-Focus BM111', ar: 'رأس قص ليزر فايبر أوتوفوكس BM111' },
    spec: { fr: 'Jusqu’à 3,3 kW · Bagues céramiques + buses incluses', ar: 'حتى 3.3 كيلوواط · مع حلقات سيراميك وفوهات' },
    basePriceMAD: 14500,
    availability: { fr: 'En stock Casablanca', ar: 'متوفر بالدار البيضاء' },
  },
  {
    id: 'acc-max-source',
    category: 'laser',
    name: { fr: 'Source Laser Fibre MAX / Raycus 1500W – 3000W', ar: 'مصدر ليزر فايبر MAX / Raycus قدرة 1500 إلى 3000 واط' },
    spec: { fr: 'Module OEM d’origine avec fibre QBH et garantie constructeur', ar: 'وحدة أصلية مع كابل ألياف QBH وضمان المصنع' },
    basePriceMAD: 48000,
    availability: { fr: 'En stock / Sur commande Casablanca', ar: 'متوفر بالدار البيضاء' },
  },
  {
    id: 'acc-chiller-3000',
    category: 'laser',
    name: { fr: 'Refroidisseur Industriel CWFL-3000 Double Circuit', ar: 'مبرد صناعي CWFL-3000 مزدوج الدائرة' },
    spec: { fr: 'Refroidissement source fibre + tête optique ±0,5 °C', ar: 'تبريد مصدر الليزر ورأس العدسات بدقة ±0.5 درجة' },
    basePriceMAD: 16000,
    availability: { fr: 'En stock Casablanca', ar: 'متوفر بالدار البيضاء' },
  },
  {
    id: 'acc-spindle-45',
    category: 'cnc',
    name: { fr: 'Broche CNC HQD 4,5 kW · Refroidissement Air ER32', ar: 'محرك CNC طراز HQD 4.5 كيلوواط تبريد هوائي' },
    spec: { fr: '18 000 tr/min · Roulements céramiques haute précision', ar: '18000 دورة/دقيقة · رولمان سيراميك عالي الدقة' },
    basePriceMAD: 6800,
    availability: { fr: 'En stock Casablanca', ar: 'متوفر بالدار البيضاء' },
  },
  {
    id: 'acc-kit-optics',
    category: 'laser',
    name: { fr: 'Pack Consommables Fiber Laser (20 Buses + 10 Fenêtres)', ar: 'حزمة مستهلكات ليزر فايبر (20 فوهة + 10 عدسات حماية)' },
    spec: { fr: 'Verres de protection quartz 27,9×4,1 mm + buses cuivre', ar: 'عدسات كوارتز 27.9×4.1 مم وفوهات نحاسية أصلية' },
    basePriceMAD: 2400,
    availability: { fr: 'Livraison 24h Maroc', ar: 'توصيل خلال 24 ساعة' },
  },
  {
    id: 'acc-plasma-kit',
    category: 'plasma',
    name: { fr: 'Kit Consommables Plasma 120A (Électrodes & Tuyères)', ar: 'طقم مستهلكات بلازما 120 أمبير (أقطاب وفوهات)' },
    spec: { fr: 'Lot de 30 pièces haute longévité hafnium', ar: 'مجموعة 30 قطعة عالية التحمل' },
    basePriceMAD: 1900,
    availability: { fr: 'En stock Casablanca', ar: 'متوفر بالدار البيضاء' },
  },
  {
    id: 'acc-sav-contract',
    category: 'sav',
    name: { fr: 'Contrat Maintenance Préventive Annuelle MGI Care', ar: 'عقد الصيانة الوقائية السنوية MGI Care' },
    spec: { fr: '3 visites/an, calibration optique & géométrique, priorité SAV <24h', ar: '3 زيارات سنوية، معايرة بصرية وهندسية، أولوية تدخل أقل من 24 ساعة' },
    basePriceMAD: null,
    availability: { fr: 'Casablanca & tout le Maroc', ar: 'الدار البيضاء وكافة المدن' },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-metallurgie',
    sector: { fr: 'Métallurgie & Tôlerie', ar: 'الصناعة المعدنية والصفائح' },
    clientName: 'Atelier Atlas Metal Pro',
    city: { fr: 'Casablanca · Zenata', ar: 'الدار البيضاء · زناتة' },
    machineUsed: 'Fiber Laser MGI-LF3015 · 3000W',
    metricHeadline: {
      fr: '+210 % de cadence et zéro reprise de bavure en 4 mois',
      ar: '+210% في سرعة الإنتاج مع إنهاء نظيف بدون تشطيب إضافي خلال 4 أشهر',
    },
    summary: {
      fr: 'Remplacement d’une découpe plasma traditionnelle par une source fibre 3 kW pour la fabrication de façades découpées et d’armoires électriques.',
      ar: 'استبدال القص التقليدي بليزر فايبر 3000 واط لتصنيع الواجهات المعدنية والخزائن الكهربائية بدقة متناهية.',
    },
    quote: {
      fr: 'L’installation à Zenata et la formation de nos deux opérateurs ont pris 3 jours. Dès la première semaine, nous avons internalisé toute notre sous-traitance inox.',
      ar: 'تم التركيب وتكوين المشغلين خلال 3 أيام فقط، ومنذ الأسبوع الأول أصبحنا ننفذ جميع طلبات الإينوكس داخل ورشتنا.',
    },
    author: {
      fr: 'Karim El Mansouri — Directeur Technique',
      ar: 'كريم المنصوري — المدير التقني',
    },
    previewImage: SITE_CONFIG.assets.fiberLaser,
    workshopDuration: '02:18',
  },
  {
    id: 'cs-menuiserie',
    sector: { fr: 'Menuiserie & Agencement', ar: 'النجارة وتجهيز الفنادق' },
    clientName: 'Boughaz Wood Interiors',
    city: { fr: 'Tanger · Zone Gzenaya', ar: 'طنجة · المنطقة الصناعية كزناية' },
    machineUsed: 'CNC Router MGI-1530 · 4 Têtes + WB3200',
    metricHeadline: {
      fr: '48 portes sculptées/jour livrées avec 42 % de délai en moins',
      ar: 'إنتاج 48 باباً منحوتاً يومياً مع تقليص آجال التسليم بنسبة 42%',
    },
    summary: {
      fr: 'Déploiement d’une CNC 4 têtes et d’une scie à format 3,2 m pour répondre à un marché hôtelier de 650 chambres.',
      ar: 'تجهيز الورشة براوتر 4 رؤوس ومنشار ألواح 3.2 متر لتنفيذ عقد تجهيز فندقي من 650 غرفة.',
    },
    quote: {
      fr: 'La précision de répétition sur le MDF et le noyer est irréprochable. Le SAV de Casablanca nous a livré un jeu de fraises en 24 heures.',
      ar: 'دقة التكرار على خشب MDF والجوز ممتازة، وخدمة ما بعد البيع بالدار البيضاء وفرت لنا المستلزمات خلال 24 ساعة.',
    },
    author: {
      fr: 'Youssef Benali — Gérant',
      ar: 'يوسف بنعلي — المسير العام',
    },
    previewImage: SITE_CONFIG.assets.cncRouter,
    workshopDuration: '01:54',
  },
  {
    id: 'cs-signaletique',
    sector: { fr: 'Signalétique & PLV', ar: 'الإشهار واللوحات المضيئة' },
    clientName: 'Horizon Sign Maroc',
    city: { fr: 'Rabat · Salé', ar: 'الرباط · سلا' },
    machineUsed: 'Laser CO2 MGI-1325 Pro · 150W',
    metricHeadline: {
      fr: 'Coupe acrylique 15 mm poli-flamme directe, -35 % de chutes',
      ar: 'قص أكريليك 15 مم بلمعان فوري وتقليص الهدر بنسبة 35%',
    },
    summary: {
      fr: 'Intégration d’un laser CO2 grand format 1300×2500 mm pour la production d’enseignes retail nationales.',
      ar: 'دمج آلة ليزر CO2 بالمقاس الكبير لتصنيع اللافتات التجارية لشبكات التوزيع الوطنية.',
    },
    quote: {
      fr: 'Nous avons testé nos propres fichiers au Showroom de Casablanca avant validation. Aucune surprise à la réception.',
      ar: 'جربنا ملفاتنا الفعلية داخل قاعة العرض بالدار البيضاء قبل الشراء، وكانت النتيجة مطابقة تماماً للتوقعات.',
    },
    author: {
      fr: 'Salma Berrada — Directrice de Production',
      ar: 'سلمى برادة — مديرة الإنتاج',
    },
    previewImage: SITE_CONFIG.assets.laserCo2,
    workshopDuration: '01:42',
  },
  {
    id: 'cs-beton',
    sector: { fr: 'Tôlerie & BTP', ar: 'الصناعة الثقيلة والبناء' },
    clientName: 'Souss Préfa & Métal',
    city: { fr: 'Agadir · Aït Melloul', ar: 'أكادير · أيت ملول' },
    machineUsed: 'Plieuse 125T + Ligne Polybloc 400',
    metricHeadline: {
      fr: '6 200 agglos calibrés/poste et ROI atteint en 11 mois',
      ar: '6200 وحدة بلوك يومياً واسترجاع الاستثمار في 11 شهراً',
    },
    summary: {
      fr: 'Automatisation d’une unité BTP avec presse vibrante PLC et atelier tôlerie équipé en presse plieuse hydraulique CNC 125T.',
      ar: 'أتمتة وحدة مواد البناء بمكبس هيدروليكي PLC وتجهيز ورشة الصفائح بمكبس ثني CNC 125 طن.',
    },
    quote: {
      fr: 'L’équipe ingénierie de Maroc Génération Industrie a supervisé le raccordement électrique et la mise en production complète sur site.',
      ar: 'أشرف فريق مهندسي Maroc Génération Industrie على الربط الكهربائي والتشغيل الكامل في المصنع باحترافية عالية.',
    },
    author: {
      fr: 'Hassan Amzil — Fondateur',
      ar: 'حسن أمزيل — المؤسس',
    },
    previewImage: SITE_CONFIG.assets.pressConcrete,
    workshopDuration: '02:35',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: {
      fr: 'Quels sont les délais de livraison et d’installation au Maroc ?',
      ar: 'ما هي آجال التوصيل والتركيب داخل المغرب؟',
    },
    answer: {
      fr: 'Pour les machines disponibles en stock au showroom de Casablanca, la livraison et l’installation sur site s’effectuent sous 48h à 72h sur l’axe Tanger–Casablanca–Marrakech–Agadir, et sous 5 jours ouvrés pour l’Oriental et le Sud. Pour les configurations sur mesure (ex. 12 kW), comptez 6 à 8 semaines clé en main.',
      ar: 'بالنسبة للآلات المتوفرة في مخزون الدار البيضاء، يتم التوصيل والتركيب خلال 48 إلى 72 ساعة في المدن الكبرى، وخلال 5 أيام عمل في باقي الجهات. أما التجهيزات المصممة حسب الطلب فتستغرق من 6 إلى 8 أسابيع شاملة التشغيل.',
    },
  },
  {
    id: 'faq-electrical',
    question: {
      fr: 'Quelle alimentation électrique faut-il prévoir dans mon atelier ?',
      ar: 'ما هو التجهيز الكهربائي المطلوب في الورشة؟',
    },
    answer: {
      fr: 'Les lasers CO2 (100W / 150W) fonctionnent en 220V monophasé stabilisé. Les Fiber Laser, CNC Router industriels, CNC Plasma, machines bois, presses plieuses et lignes béton nécessitent du 380V triphasé + neutre + mise à la terre (< 4 Ω). Nous fournissons le schéma d’implantation dès validation du devis proforma.',
      ar: 'تعمل آلات ليزر CO2 بتيار 220 فولت أحادي الطور، بينما تتطلب آلات الليزر فايبر وراوتر CNC والبلازما والنجارة ومكابس الثني والخرسانة تياراً ثلاثي الطور 380 فولت مع تأريض جيد.',
    },
  },
  {
    id: 'faq-warranty',
    question: {
      fr: 'Que couvre exactement la garantie 12 mois et le SAV ?',
      ar: 'ماذا يشمل ضمان 12 شهراً وخدمة ما بعد البيع؟',
    },
    answer: {
      fr: 'La garantie 12 mois couvre les défauts de fabrication mécaniques, électroniques et de commande numérique (hors consommables d’usure : buses, lentilles, électrodes). Nos techniciens basés à Casablanca assurent le diagnostic à distance immédiat et l’intervention sur site partout au Maroc.',
      ar: 'يغطي ضمان 12 شهراً العيوب المصنعية الميكانيكية والإلكترونية وأنظمة التحكم (باستثناء المستهلكات مثل الفوهات والعدسات). يضمن فريقنا بالدار البيضاء التشخيص الفوري عن بُعد والتدخل الميداني في جميع أنحاء المملكة.',
    },
  },
  {
    id: 'faq-spares',
    question: {
      fr: 'Les pièces détachées et consommables sont-ils disponibles localement ?',
      ar: 'هل قطع الغيار والمستهلكات متوفرة محلياً؟',
    },
    answer: {
      fr: 'Oui. Notre magasin central à Casablanca maintient un stock permanent de buses cuivre, fenêtres de protection quartz, sources fibre, bagues céramiques, broches HQD/HSD, électrodes plasma et refroidisseurs avec expédition en 24h dans tout le Royaume.',
      ar: 'نعم، يحتفظ مستودعنا المركزي بالدار البيضاء بمخزون دائم من الفوهات، عدسات الحماية، مصادر الليزر، محركات القطع ومستهلكات البلازما مع إرسال سريع خلال 24 ساعة لجميع المدن.',
    },
  },
  {
    id: 'faq-financing',
    question: {
      fr: 'Quelles sont les modalités de paiement et solutions de financement (Leasing / PME) ?',
      ar: 'ما هي طرق الأداء وحلول التمويل المتاحة للمقاولات؟',
    },
    answer: {
      fr: 'Nous émettons des devis proforma conformes aux dossiers de financement bancaire, crédit-bail (leasing industriel) et programmes d’appui aux PME. Paiement par virement bancaire, chèque certifié ou via l’organisme de financement de votre choix. Voir la page « Financer ma machine ».',
      ar: 'نصـدر فواتير أولية (Proforma) مطابقة لملفات التمويل البنكي، الإيجار التمويلي (Leasing) وبرامج دعم المقاولات. يمكن الأداء عبر التحويل البنكي، الشيك المصدق أو التمويل البنكي. انظروا صفحة «تمويل آلتي».',
    },
  },
];

export const VECTOR_FILES: VectorFile[] = IMPORTED_VECTORS;

const _LEGACY_VECTOR_FILES: VectorFile[] = [
  {
    id: 'vec-01',
    code: 'MGI-DXF-104',
    title: { fr: 'Moucharabieh Géométrique Marocain — Panneau 1200×2400', ar: 'مشربية هندسية مغربية — لوحة 1200×2400' },
    category: { fr: 'Architecture & Façades', ar: 'الهندسة والواجهات' },
    formats: ['DXF', 'SVG', 'CDR', 'PDF'],
    recommendedMachine: { fr: 'Fiber Laser / CNC Plasma', ar: 'ليزر فايبر / بلازما CNC' },
    dimensionsMm: '1200 × 2400 mm',
    downloads: 418,
    patternType: 'mashrabiya',
  },
  {
    id: 'vec-02',
    code: 'MGI-DXF-112',
    title: { fr: 'Rosace Zellige Octogonale — Porte Sculptée 2D/3D', ar: 'زخرفة زليج ثمانية — أبواب خشبية منحوتة' },
    category: { fr: 'Menuiserie & Portes', ar: 'النجارة والأبواب' },
    formats: ['DXF', 'SVG', 'CDR'],
    recommendedMachine: { fr: 'CNC Router 1530 / 2030', ar: 'راوتر CNC 1530 / 2030' },
    dimensionsMm: '900 × 2100 mm',
    downloads: 362,
    patternType: 'zellige',
  },
  {
    id: 'vec-03',
    code: 'MGI-DXF-119',
    title: { fr: 'Claustra Extérieur Brise-Soleil Paramétrique', ar: 'فاصل معماري خارجي كاسر للشمس' },
    category: { fr: 'Architecture & Façades', ar: 'الهندسة والواجهات' },
    formats: ['DXF', 'PDF', 'SVG'],
    recommendedMachine: { fr: 'Fiber Laser 3000W', ar: 'ليزر فايبر 3000 واط' },
    dimensionsMm: '1500 × 3000 mm',
    downloads: 294,
    patternType: 'facade',
  },
  {
    id: 'vec-04',
    code: 'MGI-DXF-127',
    title: { fr: 'Équerres & Platines d’Ancrage Charpente Acier 10 mm', ar: 'زوايا وصفائح تثبيت للهياكل الفولاذية 10 مم' },
    category: { fr: 'Tôlerie Industrielle', ar: 'الصفائح الصناعية' },
    formats: ['DXF', 'PDF'],
    recommendedMachine: { fr: 'Fiber Laser / CNC Plasma', ar: 'ليزر فايبر / بلازما CNC' },
    dimensionsMm: '250 × 250 mm',
    downloads: 511,
    patternType: 'bracket',
  },
  {
    id: 'vec-05',
    code: 'MGI-DXF-134',
    title: { fr: 'Portail Double Battant Contemporain — Découpe Laser', ar: 'بوابة مزدوجة عصرية للقص بالليزر' },
    category: { fr: 'Ferronnerie & Portails', ar: 'الحدادة والأبواب المعدنية' },
    formats: ['DXF', 'CDR', 'SVG', 'PDF'],
    recommendedMachine: { fr: 'Fiber Laser / CNC Plasma', ar: 'ليزر فايبر / بلازما CNC' },
    dimensionsMm: '3000 × 2200 mm',
    downloads: 487,
    patternType: 'gate',
  },
  {
    id: 'vec-06',
    code: 'MGI-DXF-141',
    title: { fr: 'Panneau Arabesque Lumineux — Plexiglas & MDF', ar: 'لوحة أرابيسك مضيئة — بليكسي و MDF' },
    category: { fr: 'Signalétique & Déco', ar: 'الإشهار والديكور' },
    formats: ['DXF', 'CDR', 'SVG'],
    recommendedMachine: { fr: 'Laser CO2 1325 Pro', ar: 'ليزر CO2 طراز 1325' },
    dimensionsMm: '800 × 1600 mm',
    downloads: 329,
    patternType: 'arabesque',
  },
  {
    id: 'vec-07',
    code: 'MGI-DXF-148',
    title: { fr: 'Assemblage Mobilier Nesting Sans Vis — Contreplaqué 18 mm', ar: 'تصميم أثاث متشابك بدون براغي — خشب 18 مم' },
    category: { fr: 'Menuiserie & Portes', ar: 'النجارة والأبواب' },
    formats: ['DXF', 'SVG', 'PDF'],
    recommendedMachine: { fr: 'CNC Router ATC 2030', ar: 'راوتر CNC ATC 2030' },
    dimensionsMm: '1220 × 2440 mm',
    downloads: 246,
    patternType: 'joinery',
  },
  {
    id: 'vec-08',
    code: 'MGI-DXF-155',
    title: { fr: 'Gabarit Lettres Boîtier & Totem Signalétique Retail', ar: 'قالب حروف بارزة ولافتات تجارية' },
    category: { fr: 'Signalétique & Déco', ar: 'الإشهار والديكور' },
    formats: ['CDR', 'DXF', 'SVG', 'PDF'],
    recommendedMachine: { fr: 'Laser CO2 / CNC Router', ar: 'ليزر CO2 / راوتر CNC' },
    dimensionsMm: '1000 × 2000 mm',
    downloads: 198,
    patternType: 'signage',
  },
];

export function buildProductJsonLd(machine: Machine, lang: Lang, origin: string) {
  const finalPrice = computeFinalPrice(machine.basePriceMAD);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: machine.name[lang],
    sku: machine.sku,
    description: machine.description[lang],
    image: machine.image.startsWith('http')
      ? machine.image
      : `${origin}${machine.image}`,
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.brandName,
    },
    offers:
      finalPrice !== null
        ? {
            '@type': 'Offer',
            priceCurrency: 'MAD',
            price: String(finalPrice),
            availability: machine.inStockCasablanca
              ? 'https://schema.org/InStock'
              : 'https://schema.org/PreOrder',
            url: `${origin}/machines/${machine.slug}`,
            seller: {
              '@type': 'Organization',
              name: SITE_CONFIG.brandName,
            },
          }
        : {
            '@type': 'Offer',
            priceCurrency: 'MAD',
            availability: 'https://schema.org/PreOrder',
            url: `${origin}/machines/${machine.slug}`,
          },
  };
}
