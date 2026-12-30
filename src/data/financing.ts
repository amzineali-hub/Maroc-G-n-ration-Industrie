import type { Lang } from '../config/siteConfig';

/** Règles d'orientation, tirées du kit d'accompagnement du CRI Casablanca-Settat (août 2026). */
export const FINANCING_CHECKED_ON = '29/12/2026';
export const FINANCING_SOURCE_URL =
  'https://casainvest.ma/sites/default/files/Kit_ccompagnement_Entreprise_aout_2026.pdf';

export type Holder = 'company' | 'new' | 'cooperative' | 'auto';

export interface FinancingProfile {
  holder: Holder;
  amount: number;
  youngCompany: boolean; // moins de 5 ans
  smallRevenue: boolean; // CA HT <= 10 MDH
}

export interface FinancingOption {
  id: string;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  matches: (p: FinancingProfile) => boolean;
  links?: { label: string; url: string }[];
}

export const FINANCING_OPTIONS: FinancingOption[] = [
  {
    id: 'odco',
    title: { fr: 'ODCO : accompagnement des coopératives', ar: 'مكتب تنمية التعاون: مواكبة التعاونيات' },
    detail: {
      fr: 'L’Office du Développement de la Coopération accompagne et oriente les coopératives, via ses délégations régionales. Il a signé en 2026 une convention avec JAIDA, société de financement de l’économie sociale, pour l’accès des coopératives au financement.',
      ar: 'يواكب مكتب تنمية التعاون التعاونيات ويوجهها عبر مندوبياته الجهوية. وقد وقع سنة 2026 اتفاقية مع «جيدة»، وهي شركة تمويل للاقتصاد الاجتماعي، لتيسير ولوج التعاونيات إلى التمويل.',
    },
    links: [{ label: 'ODCO', url: 'https://www.odco.gov.ma' }],
    matches: (p) => p.holder === 'cooperative',
  },
  {
    id: 'indh-coop',
    title: { fr: 'INDH : appui aux coopératives', ar: 'المبادرة الوطنية للتنمية البشرية: دعم التعاونيات' },
    detail: {
      fr: 'Jusqu’à 200 000 DH par projet, soit 90 % du coût, pour des coopératives majoritairement féminines ou intégrant des jeunes (18 à 45 ans, sans emploi ni soutien public antérieur). Selon les appels à projets de votre province.',
      ar: 'حتى 200.000 درهم للمشروع، أي 90% من الكلفة، للتعاونيات ذات الأغلبية النسائية أو التي تضم شبابا (18 إلى 45 سنة، دون شغل ودون دعم عمومي سابق). حسب طلبات المشاريع بإقليمكم.',
    },
    links: [{ label: 'INDH', url: 'https://www.indh.ma' }],
    matches: (p) => p.holder === 'cooperative' && p.amount <= 222_000,
  },
  {
    id: 'indh-jeunes',
    title: { fr: 'INDH : jeunes porteurs de projets', ar: 'المبادرة الوطنية للتنمية البشرية: الشباب حاملو المشاريع' },
    detail: {
      fr: 'Jusqu’à 100 000 DH, au plus 90 % du coût, pour les 18 à 45 ans sans emploi ni soutien public antérieur, avec une activité de 12 mois au plus. Selon les appels à projets de votre province.',
      ar: 'حتى 100.000 درهم وفي حدود 90% من الكلفة، للشباب من 18 إلى 45 سنة دون شغل ودون دعم عمومي سابق، ونشاط لا يتجاوز 12 شهرا. حسب طلبات المشاريع بإقليمكم.',
    },
    links: [{ label: 'INDH', url: 'https://www.indh.ma' }],
    matches: (p) => (p.holder === 'new' || p.holder === 'auto') && p.amount <= 111_000,
  },
  {
    id: 'microcredit',
    title: { fr: 'Microcrédit', ar: 'القروض الصغرى' },
    detail: {
      fr: 'Les associations de microfinance prêtent aux très petites activités. Le montant est plafonné : demandez le maximum possible.',
      ar: 'تمنح جمعيات التمويل الأصغر قروضا للأنشطة الصغيرة جدا. المبلغ محدد بسقف، فاستفسروا عن الحد الأقصى.',
    },
    matches: (p) => p.holder === 'auto' && p.amount <= 150_000,
  },
  {
    id: 'participative',
    title: { fr: 'Financement participatif (banques islamiques)', ar: 'التمويل التشاركي (الأبناك التشاركية)' },
    detail: {
      fr: 'En Mourabaha, la banque achète le matériel puis vous le revend avec une marge connue, payable par échéances. L’Ijara est une formule de location. À demander à Al Akhdar Bank, Umnia Bank, Bank Assafa, Bank Al Yousr ou Bank Al Karam, en vérifiant que la machine est éligible.',
      ar: 'في صيغة المرابحة، يشتري البنك المعدات ثم يبيعها لكم بهامش ربح معلوم يؤدى على أقساط. أما الإجارة فهي صيغة كراء. استفسروا لدى الأخضر بنك أو أمنية بنك أو بنك الصفاء أو بنك اليسر أو بنك الكرم، مع التأكد من أهلية الآلة.',
    },
    links: [{ label: 'Al Akhdar Bank', url: 'https://www.alakhdarbank.ma' }, { label: 'Bank Assafa', url: 'https://www.bankassafa.com' }],
    matches: () => true,
  },
  {
    id: 'leasing',
    title: { fr: 'Crédit-bail (leasing)', ar: 'الإيجار التمويلي (ليزينغ)' },
    detail: {
      fr: 'La société de leasing achète la machine et vous la loue, avec option d’achat en fin de contrat. Sans historique, un apport ou une caution peut être demandé. Comparez au moins deux offres.',
      ar: 'تشتري شركة الليزينغ الآلة وتؤجرها لكم مع إمكانية تملكها في نهاية العقد. في غياب سابقة محاسبية قد يطلب تمويل ذاتي أو ضمانة. قارنوا بين عرضين على الأقل.',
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
    links: [{ label: 'Tamwilcom', url: 'https://www.tamwilcom.ma' }],
    matches: (p) =>
      p.holder !== 'cooperative' && p.youngCompany && p.smallRevenue && p.amount <= 1_200_000,
  },
  {
    id: 'istitmar',
    title: { fr: 'Damane Istitmar', ar: 'ضمان الاستثمار' },
    detail: {
      fr: 'Au-delà de 1 MDH, Tamwilcom garantit 60 % des crédits d’investissement et des leasings à moyen et long terme.',
      ar: 'فوق مليون درهم، تضمن «تمويلكم» 60% من قروض الاستثمار وعقود الليزينغ المتوسطة والطويلة المدى.',
    },
    links: [{ label: 'Tamwilcom', url: 'https://www.tamwilcom.ma' }],
    matches: (p) => (p.holder === 'company' || p.holder === 'new') && p.amount > 1_000_000,
  },
  {
    id: 'charte',
    title: { fr: 'Charte de l’investissement (TPME)', ar: 'ميثاق الاستثمار (المقاولات الصغرى والمتوسطة)' },
    detail: {
      fr: 'Prime pouvant atteindre 30 % pour un projet de 1 à 50 MDH, avec au moins 10 % de fonds propres et des critères d’emploi. Dépôt auprès du CRI.',
      ar: 'منحة قد تصل إلى 30% لمشروع بين مليون و50 مليون درهم، مع 10% على الأقل من الأموال الذاتية وشروط للتشغيل. يودع الملف لدى المركز الجهوي للاستثمار.',
    },
    links: [{ label: 'CRI Invest', url: 'https://www.cri-invest.ma' }, { label: 'CRI Casablanca-Settat', url: 'https://casainvest.ma' }],
    matches: (p) =>
      (p.holder === 'company' || p.holder === 'new') && p.amount >= 1_000_000 && p.amount <= 50_000_000,
  },
];

export const FINANCING_DOCUMENTS: Record<Holder, Record<Lang, string[]>> = {
  company: {
    fr: [
      'Statuts à jour',
      'Extrait du Registre de Commerce (moins de 3 mois)',
      'ICE et identifiant fiscal',
      'Bilans des derniers exercices',
      'Attestations de régularité fiscale et CNSS',
      'Relevés bancaires récents',
      'Facture proforma et fiche technique de la machine',
    ],
    ar: [
      'النظام الأساسي محين',
      'مستخرج السجل التجاري (أقل من 3 أشهر)',
      'التعريف الموحد للمقاولة والتعريف الضريبي',
      'القوائم المالية للسنوات الأخيرة',
      'شهادتا الوضعية الجبائية والضمان الاجتماعي',
      'كشوفات بنكية حديثة',
      'الفاتورة الأولية والبطاقة التقنية للآلة',
    ],
  },
  new: {
    fr: [
      'Statuts et Registre de Commerce (ou certificat négatif si la société est en création)',
      'Carte nationale des associés',
      'Plan d’affaires avec prévisionnel sur 3 ans (à la place des bilans)',
      'Justificatif de l’apport personnel',
      'CV, diplômes ou expérience du porteur',
      'Facture proforma et fiche technique de la machine',
    ],
    ar: [
      'النظام الأساسي والسجل التجاري (أو الشهادة السلبية إذا كانت الشركة في طور الإحداث)',
      'البطاقة الوطنية للشركاء',
      'مخطط الأعمال مع توقعات لثلاث سنوات (بدل القوائم المالية)',
      'ما يثبت التمويل الذاتي',
      'السيرة الذاتية أو الشواهد أو تجربة حامل المشروع',
      'الفاتورة الأولية والبطاقة التقنية للآلة',
    ],
  },
  cooperative: {
    fr: [
      'Statuts et inscription au registre des coopératives',
      'Liste des membres et procès-verbal de l’assemblée générale',
      'Carte nationale des membres du bureau',
      'Étude du projet (les comptes, s’ils existent)',
      'Justificatif de la contribution de la coopérative',
      'Facture proforma et fiche technique de la machine',
    ],
    ar: [
      'النظام الأساسي والتسجيل في سجل التعاونيات',
      'لائحة الأعضاء ومحضر الجمع العام',
      'البطاقة الوطنية لأعضاء المكتب',
      'دراسة المشروع (والحسابات إن وجدت)',
      'ما يثبت مساهمة التعاونية',
      'الفاتورة الأولية والبطاقة التقنية للآلة',
    ],
  },
  auto: {
    fr: [
      'Carte ou inscription au registre de l’auto-entrepreneur',
      'Carte nationale',
      'Déclarations de chiffre d’affaires (si l’activité a commencé)',
      'Relevés bancaires récents',
      'Description du projet et prévision de recettes',
      'Facture proforma et fiche technique de la machine',
    ],
    ar: [
      'بطاقة أو تسجيل المقاول الذاتي',
      'البطاقة الوطنية',
      'تصريحات رقم المعاملات (إذا بدأ النشاط)',
      'كشوفات بنكية حديثة',
      'وصف المشروع وتوقعات المداخيل',
      'الفاتورة الأولية والبطاقة التقنية للآلة',
    ],
  },
};
