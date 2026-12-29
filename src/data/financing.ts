import type { Lang } from '../config/siteConfig';

/** Règles d'orientation, tirées du kit d'accompagnement du CRI Casablanca-Settat (octobre 2025). */
export const FINANCING_CHECKED_ON = '29/12/2026';
export const FINANCING_SOURCE_URL =
  'https://casainvest.ma/sites/default/files/Kit%20de%20l%E2%80%99accompagnement%20de%20l%E2%80%99Entreprise-OCTOBRE-2025%20(1)%20(1).pdf';

export interface FinancingProfile {
  amount: number;
  youngCompany: boolean; // moins de 5 ans
  smallRevenue: boolean; // CA HT <= 10 MDH
}

export interface FinancingOption {
  id: string;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  matches: (p: FinancingProfile) => boolean;
}

export const FINANCING_OPTIONS: FinancingOption[] = [
  {
    id: 'participative',
    title: { fr: 'Financement participatif (banques islamiques)', ar: 'التمويل التشاركي (الأبناك التشاركية)' },
    detail: {
      fr: 'En Mourabaha, la banque achète le matériel puis vous le revend avec une marge connue, payable par échéances. L’Ijara est une formule de location. À demander à Al Akhdar Bank, Umnia Bank, Bank Assafa, Bank Al Yousr ou Bank Al Karam, en vérifiant que la machine est éligible.',
      ar: 'في صيغة المرابحة، يشتري البنك المعدات ثم يبيعها لكم بهامش ربح معلوم يؤدى على أقساط. أما الإجارة فهي صيغة كراء. استفسروا لدى الأخضر بنك أو أمنية بنك أو بنك الصفاء أو بنك اليسر أو بنك الكرم، مع التأكد من أهلية الآلة.',
    },
    matches: () => true,
  },
  {
    id: 'leasing',
    title: { fr: 'Crédit-bail (leasing)', ar: 'الإيجار التمويلي (ليزينغ)' },
    detail: {
      fr: 'La société de leasing achète la machine et vous la loue, avec option d’achat en fin de contrat. Demandez au moins deux offres.',
      ar: 'تشتري شركة الليزينغ الآلة وتؤجرها لكم مع إمكانية تملكها في نهاية العقد. اطلبوا عرضين على الأقل.',
    },
    matches: () => true,
  },
  {
    id: 'bank',
    title: { fr: 'Crédit d’équipement bancaire', ar: 'قرض التجهيز البنكي' },
    detail: {
      fr: 'Prêt à moyen terme auprès de votre banque. Un apport est généralement demandé.',
      ar: 'قرض متوسط المدى لدى بنككم. يُطلب عادة تمويل ذاتي.',
    },
    matches: () => true,
  },
  {
    id: 'intelaka',
    title: { fr: 'Intelaka (garantie Damane Intelak)', ar: 'انطلاقة (ضمان إنطلاق)' },
    detail: {
      fr: 'Tamwilcom garantit 80 % du prêt bancaire, jusqu’à 1,2 MDH, pour les entreprises de moins de 5 ans au CA HT de 10 MDH au plus.',
      ar: 'تضمن «تمويلكم» 80% من القرض البنكي في حدود 1.2 مليون درهم، للمقاولات التي يقل عمرها عن 5 سنوات ولا يتجاوز رقم معاملاتها 10 ملايين درهم دون رسوم.',
    },
    matches: (p) => p.youngCompany && p.smallRevenue && p.amount <= 1_200_000,
  },
  {
    id: 'istitmar',
    title: { fr: 'Damane Istitmar', ar: 'ضمان الاستثمار' },
    detail: {
      fr: 'Au-delà de 1 MDH, Tamwilcom garantit 60 % des crédits d’investissement et des leasings à moyen et long terme.',
      ar: 'فوق مليون درهم، تضمن «تمويلكم» 60% من قروض الاستثمار وعقود الليزينغ المتوسطة والطويلة المدى.',
    },
    matches: (p) => p.amount > 1_000_000,
  },
  {
    id: 'charte',
    title: { fr: 'Charte de l’investissement (TPME)', ar: 'ميثاق الاستثمار (المقاولات الصغرى والمتوسطة)' },
    detail: {
      fr: 'Prime pouvant atteindre 30 % pour un projet de 1 à 50 MDH, avec au moins 10 % de fonds propres et des critères d’emploi. Dépôt auprès du CRI.',
      ar: 'منحة قد تصل إلى 30% لمشروع بين مليون و50 مليون درهم، مع 10% على الأقل من الأموال الذاتية وشروط للتشغيل. يودع الملف لدى المركز الجهوي للاستثمار.',
    },
    matches: (p) => p.amount >= 1_000_000 && p.amount <= 50_000_000,
  },
];

export const FINANCING_DOCUMENTS: Record<Lang, string[]> = {
  fr: [
    'Statuts à jour',
    'Extrait du Registre de Commerce (moins de 3 mois)',
    'ICE et identifiant fiscal',
    'Bilans des derniers exercices, ou prévisionnel sur 3 ans pour une jeune entreprise',
    'Attestations de régularité fiscale et CNSS',
    'Relevés bancaires récents',
    'Facture proforma et fiche technique de la machine',
  ],
  ar: [
    'النظام الأساسي محين',
    'مستخرج السجل التجاري (أقل من 3 أشهر)',
    'التعريف الموحد للمقاولة والتعريف الضريبي',
    'القوائم المالية الأخيرة، أو توقعات لثلاث سنوات بالنسبة للمقاولة الحديثة',
    'شهادتا الوضعية الجبائية والضمان الاجتماعي',
    'كشوفات بنكية حديثة',
    'الفاتورة الأولية والبطاقة التقنية للآلة',
  ],
};
