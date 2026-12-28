import type { Lang } from '../config/siteConfig';

export const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      machines: string;
      accessories: string;
      vectors: string;
      showroom: string;
      contact: string;
      requestQuote: string;
      allMachines: string;
      megaTitle: string;
      megaSub: string;
    };
    hero: {
      locationLine: string;
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondaryPrefix: string;
      reassurance: Array<{ title: string; detail: string }>;
    };
    catalog: {
      kicker: string;
      heading: string;
      subheading: string;
      allTab: string;
      workingArea: string;
      power: string;
      materials: string;
      inStock: string;
      onOrder: string;
      datasheet: string;
      whatsappQuote: string;
      proformaBtn: string;
      viewAll: string;
      noResults: string;
    };
    comparison: {
      kicker: string;
      heading: string;
      subheading: string;
      colMachine: string;
      colMaterials: string;
      colPower: string;
      colThickness: string;
      colUse: string;
      colPrice: string;
    };
    showroom: {
      kicker: string;
      heading: string;
      description: string;
      addressLabel: string;
      hoursLabel: string;
      phoneLabel: string;
      highlights: string[];
      formTitle: string;
      nameLabel: string;
      companyLabel: string;
      phoneInputLabel: string;
      machineLabel: string;
      dateLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
    };
    proof: {
      kicker: string;
      heading: string;
      subheading: string;
      workshopPreview: string;
      faqKicker: string;
      faqHeading: string;
    };
    vectorsTeaser: {
      kicker: string;
      heading: string;
      description: string;
      cta: string;
      formatsNote: string;
    };
    vectorsPage: {
      heading: string;
      subheading: string;
      searchPlaceholder: string;
      allFormats: string;
      downloadBtn: string;
      dimensions: string;
      machine: string;
      downloadsCount: string;
      seoLabel: string;
      seoNoIndexActive: string;
      seoIndexActive: string;
      prevPage: string;
      nextPage: string;
      pageOf: string;
    };
    accessoriesPage: {
      kicker: string;
      heading: string;
      subheading: string;
      all: string;
      laser: string;
      cnc: string;
      plasma: string;
      sav: string;
      orderWhatsapp: string;
      savBannerTitle: string;
      savBannerText: string;
    };
    productDetail: {
      backToCatalog: string;
      specifications: string;
      includedServices: string[];
      requestProforma: string;
      whatsappDirect: string;
      bookDemo: string;
      warrantyNote: string;
    };
    proforma: {
      title: string;
      subtitle: string;
      machineLabel: string;
      priceLabel: string;
      fullName: string;
      company: string;
      city: string;
      sector: string;
      phone: string;
      notes: string;
      submitProforma: string;
      sendWhatsapp: string;
      printSummary: string;
      readyTitle: string;
      readySubtitle: string;
      refPrefix: string;
      validity: string;
      newQuote: string;
      sectors: string[];
    };
    contactPage: {
      kicker: string;
      heading: string;
      subheading: string;
      directLine: string;
      whatsappInstant: string;
      showroomAddress: string;
      hours: string;
      openQuote: string;
    };
    assistant: {
      buttonLabel: string;
      title: string;
      subtitle: string;
      welcome: string;
      placeholder: string;
      send: string;
      quickPrompts: string[];
      errorFallback: string;
      whatsappShortcut: string;
    };
    footer: {
      tagline: string;
      quickLinks: string;
      categoriesTitle: string;
      showroomTitle: string;
      copyright: string;
    };
  }
> = {
  fr: {
    nav: {
      machines: 'Machines',
      accessories: 'Accessoires & SAV',
      vectors: 'Bibliothèque DXF',
      showroom: 'Showroom Casablanca',
      contact: 'Contact',
      requestQuote: 'Demander un Devis',
      allMachines: 'Voir tout le catalogue',
      megaTitle: 'Gammes Industrielles',
      megaSub: 'Machines livrées, installées et garanties 12 mois partout au Maroc.',
    },
    hero: {
      locationLine: 'Showroom & Centre d’Ingénierie · Casablanca, Maroc',
      title: 'L’ingénierie CNC & Laser de haute précision au Maroc',
      subtitle:
        'Livraison, installation, formation sur site et garantie 12 mois — Showroom à Casablanca.',
      ctaPrimary: 'Explorer le Catalogue',
      ctaSecondaryPrefix: 'WhatsApp',
      reassurance: [
        {
          title: 'Livraison & Installation',
          detail: 'Mise en service complète partout au Maroc',
        },
        {
          title: 'Garantie 12 Mois',
          detail: 'Couverture pièces, mécanique et commande CNC',
        },
        {
          title: 'SAV & Pièces en Stock',
          detail: 'Magasin central Casablanca, expédition 24h',
        },
        {
          title: 'Formation Opérateur',
          detail: 'Prise en main FAO/CNC incluse sur site',
        },
      ],
    },
    catalog: {
      kicker: 'Catalogue Industriel',
      heading: 'Machines sélectionnées pour la production exigeante',
      subheading:
        'Chaque équipement est calibré avant expédition dans notre showroom de Casablanca et livré prêt à produire.',
      allTab: 'Toutes',
      workingArea: 'Zone utile',
      power: 'Puissance',
      materials: 'Matériaux',
      inStock: 'En stock Casablanca',
      onOrder: 'Sur configuration',
      datasheet: 'Fiche technique',
      whatsappQuote: 'Devis WhatsApp',
      proformaBtn: 'Devis Proforma',
      viewAll: 'Voir le catalogue complet',
      noResults: 'Aucune machine dans cette catégorie pour le moment.',
    },
    comparison: {
      kicker: 'Matrice Technique',
      heading: 'Comparatif des gammes phares',
      subheading:
        'Identifiez immédiatement la technologie adaptée à vos matériaux, épaisseurs et cadences de production.',
      colMachine: 'Modèle',
      colMaterials: 'Matériaux compatibles',
      colPower: 'Puissance',
      colThickness: 'Épaisseur / Capacité',
      colUse: 'Usage recommandé',
      colPrice: 'Tarif indicatif',
    },
    showroom: {
      kicker: 'Showroom Casablanca',
      heading: 'Testez vos propres matériaux en démonstration réelle',
      description:
        'Notre espace technique à Casablanca met en fonctionnement permanent nos gammes Fiber Laser, CNC Router, Laser CO2 et Plasma. Apportez vos plans DXF ou échantillons pour valider la vitesse et la qualité de coupe avec nos ingénieurs.',
      addressLabel: 'Adresse du Showroom',
      hoursLabel: 'Horaires d’ouverture',
      phoneLabel: 'Ligne unique & WhatsApp',
      highlights: [
        'Essais de découpe gratuits sur vos tôles, bois ou acrylique',
        'Étude d’implantation atelier & prérequis électriques 220V/380V',
        'Dossier Proforma prêt pour financement bancaire ou leasing',
      ],
      formTitle: 'Réserver une démonstration à Casablanca',
      nameLabel: 'Nom complet',
      companyLabel: 'Entreprise / Atelier',
      phoneInputLabel: 'Téléphone / WhatsApp',
      machineLabel: 'Gamme souhaitée',
      dateLabel: 'Date souhaitée',
      submitBtn: 'Confirmer le rendez-vous',
      successTitle: 'Rendez-vous enregistré',
      successBody:
        'Un ingénieur Maroc Génération Industrie à Casablanca vous confirme votre créneau sous 2 heures ouvrées.',
    },
    proof: {
      kicker: 'Preuves Industrielles B2B',
      heading: 'Résultats mesurés en ateliers partout au Maroc',
      subheading:
        'Métallurgie, menuiserie, signalétique et préfabriqué béton : des gains de cadence vérifiés sur le terrain.',
      workshopPreview: 'Aperçu atelier',
      faqKicker: 'Questions Techniques',
      faqHeading: 'Livraison, installation, garantie & financement',
    },
    vectorsTeaser: {
      kicker: 'Espace Ressources CAO',
      heading: 'Bibliothèque DXF & Vecteurs prêts à découper',
      description:
        'Accédez à notre espace dédié de fichiers propres (moucharabiehs, zellige, portails, platines industrielles) séparé de la vitrine principale, avec recherche et filtres par format.',
      cta: 'Ouvrir la Bibliothèque DXF',
      formatsNote: 'Formats disponibles : DXF · CDR · SVG · PDF',
    },
    vectorsPage: {
      heading: 'Bibliothèque DXF & Vecteurs Industriels',
      subheading:
        'Fichiers vectoriels vérifiés pour découpe Fiber Laser, CNC Router, CO2 et Plasma.',
      searchPlaceholder: 'Rechercher un motif, portail, moucharabieh, référence...',
      allFormats: 'Tous formats',
      downloadBtn: 'Télécharger',
      dimensions: 'Dimensions',
      machine: 'Machine conseillée',
      downloadsCount: 'téléchargements',
      seoLabel: 'Directive SEO /vectors',
      seoNoIndexActive: 'noindex, follow actif',
      seoIndexActive: 'index, follow actif',
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      pageOf: 'Page',
    },
    accessoriesPage: {
      kicker: 'Consommables & Service Après-Vente',
      heading: 'Pièces d’origine en stock à Casablanca',
      subheading:
        'Têtes de coupe, refroidisseurs, broches, optiques ZnSe/quartz et contrats de maintenance préventive pour sécuriser votre disponibilité machine.',
      all: 'Tous',
      laser: 'Optique & Laser',
      cnc: 'Broches CNC',
      plasma: 'Consommables Plasma',
      sav: 'Contrats SAV',
      orderWhatsapp: 'Commander sur WhatsApp',
      savBannerTitle: 'Urgence SAV ou pièce spécifique ?',
      savBannerText:
        'Envoyez la photo de votre référence par WhatsApp au +212 719-242064 pour une expédition dans la journée depuis Casablanca.',
    },
    productDetail: {
      backToCatalog: 'Retour au catalogue',
      specifications: 'Fiche technique détaillée',
      includedServices: [
        'Livraison et déchargement coordonnés partout au Maroc',
        'Installation, mise à niveau et calibration géométrique sur site',
        'Formation complète de vos opérateurs (logiciel + maintenance)',
        'Garantie constructeur 12 mois + support technique Casablanca',
      ],
      requestProforma: 'Générer un Devis Proforma',
      whatsappDirect: 'Devis immédiat WhatsApp',
      bookDemo: 'Voir en démo à Casablanca',
      warrantyNote: 'Prix indicatif HT / TTC précisé sur devis proforma officiel.',
    },
    proforma: {
      title: 'Demande de Devis Proforma',
      subtitle:
        'Obtenez immédiatement un récapitulatif proforma officiel imprimable ou transmettez-le en un clic sur WhatsApp.',
      machineLabel: 'Machine sélectionnée',
      priceLabel: 'Tarif indicatif',
      fullName: 'Nom & Prénom',
      company: 'Société / Atelier',
      city: 'Ville de livraison',
      sector: 'Secteur d’activité',
      phone: 'Téléphone / WhatsApp',
      notes: 'Précisions techniques (matériaux, épaisseurs, leasing...)',
      submitProforma: 'Générer le récapitulatif Proforma',
      sendWhatsapp: 'Envoyer sur WhatsApp (+212 719-242064)',
      printSummary: 'Imprimer / Enregistrer en PDF',
      readyTitle: 'Proforma pré-établi prêt à transmettre',
      readySubtitle:
        'Récapitulatif officiel Maroc Génération Industrie — Casablanca, Maroc',
      refPrefix: 'MGI-PF',
      validity: 'Validité indicative : 15 jours · Garantie 12 mois incluse',
      newQuote: 'Modifier les informations',
      sectors: [
        'Métallurgie & Tôlerie',
        'Menuiserie & Agencement',
        'Signalétique & Publicité',
        'Construction & Béton',
        'Mécanique de Précision',
        'Autre secteur industriel',
      ],
    },
    contactPage: {
      kicker: 'Contact & Ingénierie Commerciale',
      heading: 'Un interlocuteur unique à Casablanca pour vos projets',
      subheading:
        'Devis proforma, dimensionnement technique, essais en showroom ou pièces détachées : joignez directement notre équipe.',
      directLine: 'Ligne directe unique',
      whatsappInstant: 'WhatsApp Commercial & SAV',
      showroomAddress: 'Showroom Casablanca',
      hours: 'Horaires',
      openQuote: 'Ouvrir le configurateur de Devis Proforma',
    },
    assistant: {
      buttonLabel: 'Assistant Technique',
      title: 'Assistant Maroc Génération Industrie',
      subtitle: 'Conseil CNC, Laser, tarifs & Showroom Casablanca',
      welcome:
        'Bonjour. Je suis l’assistant technique Maroc Génération Industrie (Casablanca). Indiquez vos matériaux, épaisseurs ou budget pour identifier la machine adaptée.',
      placeholder: 'Ex : Quelle puissance Fiber Laser pour couper 12 mm d’acier ?',
      send: 'Envoyer',
      quickPrompts: [
        'Fiber Laser pour acier 12 mm',
        'Prix CNC Router 4 têtes',
        'Rendez-vous Showroom Casablanca',
      ],
      errorFallback:
        'Le service assistant est momentanément indisponible. Contactez directement nos ingénieurs sur WhatsApp au +212 719-242064.',
      whatsappShortcut: 'Poursuivre sur WhatsApp',
    },
    footer: {
      tagline:
        'Distributeur et intégrateur de machines industrielles haute précision au Maroc. Livraison, installation, formation et SAV depuis Casablanca.',
      quickLinks: 'Navigation',
      categoriesTitle: 'Équipements',
      showroomTitle: 'Showroom Casablanca',
      copyright: '© Maroc Génération Industrie. Tous droits réservés.',
    },
  },
  ar: {
    nav: {
      machines: 'الآلات',
      accessories: 'الإكسسوارات والـ SAV',
      vectors: 'مكتبة DXF',
      showroom: 'قاعة العرض بالدار البيضاء',
      contact: 'اتصل بنا',
      requestQuote: 'طلب عرض سعر',
      allMachines: 'عرض الكتالوج الكامل',
      megaTitle: 'المجموعات الصناعية',
      megaSub: 'آلات يتم توصيلها وتركيبها مع ضمان 12 شهراً في جميع أنحاء المغرب.',
    },
    hero: {
      locationLine: 'قاعة العرض ومركز الهندسة · الدار البيضاء، المغرب',
      title: 'هندسة CNC والليزر عالية الدقة في المغرب',
      subtitle:
        'التوصيل، التركيب، التكوين الميداني وضمان 12 شهراً — قاعة العرض بالدار البيضاء.',
      ctaPrimary: 'استكشف الكتالوج',
      ctaSecondaryPrefix: 'واتساب',
      reassurance: [
        {
          title: 'التوصيل والتركيب',
          detail: 'تشغيل كامل في جميع مدن المغرب',
        },
        {
          title: 'ضمان 12 شهراً',
          detail: 'تغطية شاملة للميكانيك وأنظمة التحكم',
        },
        {
          title: 'خدمة ما بعد البيع وقطع الغيار',
          detail: 'مخزون مركزي بالدار البيضاء وإرسال خلال 24 ساعة',
        },
        {
          title: 'تكوين المشغلين',
          detail: 'تدريب عملي شامل داخل ورشتكم',
        },
      ],
    },
    catalog: {
      kicker: 'الكتالوج الصناعي',
      heading: 'آلات مختارة للإنتاج الصناعي الدقيق',
      subheading:
        'تخضع كل آلة للمعايرة والاختبار داخل قاعة العرض بالدار البيضاء قبل تسليمها جاهزة للإنتاج.',
      allTab: 'الكل',
      workingArea: 'مساحة العمل',
      power: 'القدرة',
      materials: 'المواد',
      inStock: 'متوفر بالدار البيضاء',
      onOrder: 'حسب الطلب',
      datasheet: 'البطاقة التقنية',
      whatsappQuote: 'عرض سعر واتساب',
      proformaBtn: 'فاتورة أولية Proforma',
      viewAll: 'عرض جميع الآلات',
      noResults: 'لا توجد آلات في هذه الفئة حالياً.',
    },
    comparison: {
      kicker: 'المصفوفة التقنية',
      heading: 'مقارنة المجموعات الرئيسية',
      subheading:
        'اختر التكنولوجيا الأنسب لطبيعة المواد والسمك ووتيرة الإنتاج في ورشتك.',
      colMachine: 'الطراز',
      colMaterials: 'المواد المتوافقة',
      colPower: 'القدرة',
      colThickness: 'السمك / الطاقة',
      colUse: 'الاستخدام الموصى به',
      colPrice: 'السعر التقديري',
    },
    showroom: {
      kicker: 'قاعة العرض بالدار البيضاء',
      heading: 'اختبر موادك مباشرة في عرض حي داخل قاعة العرض',
      description:
        'تضم قاعة العرض بالدار البيضاء آلات الليزر فايبر وراوتر CNC وليزر CO2 والبلازما قيد التشغيل الدائم. أحضر ملفات DXF أو عيناتك للتحقق من سرعة وجودة القص مع مهندسينا.',
      addressLabel: 'عنوان قاعة العرض',
      hoursLabel: 'أوقات العمل',
      phoneLabel: 'الخط الموحد والواتساب',
      highlights: [
        'تجارب قص مجانية على صفائحك أو الخشب أو البليكسي',
        'دراسة تهيئة الورشة والمتطلبات الكهربائية 220V/380V',
        'إعداد فاتورة أولية Proforma مطابقة لملفات التمويل البنكي والليزينغ',
      ],
      formTitle: 'حجز موعد عرض حي بالدار البيضاء',
      nameLabel: 'الاسم الكامل',
      companyLabel: 'الشركة / الورشة',
      phoneInputLabel: 'الهاتف / الواتساب',
      machineLabel: 'الآلة المطلوبة',
      dateLabel: 'التاريخ المفضل',
      submitBtn: 'تأكيد الموعد',
      successTitle: 'تم تسجيل الموعد بنجاح',
      successBody:
        'سيتواصل معكم مهندس Maroc Génération Industrie بالدار البيضاء لتأكيد التوقيت خلال ساعتين.',
    },
    proof: {
      kicker: 'نتائج صناعية ميدانية B2B',
      heading: 'نتائج موثقة في الورشات والمصانع بالمغرب',
      subheading:
        'الحدادة، النجارة، الإشهار ومواد البناء: تحسن ملموس في الإنتاجية وجودة التشطيب.',
      workshopPreview: 'معاينة الورشة',
      faqKicker: 'الأسئلة التقنية الشائعة',
      faqHeading: 'التوصيل، الكهرباء، الضمان والتمويل',
    },
    vectorsTeaser: {
      kicker: 'فضاء الموارد الهندسية CAO',
      heading: 'مكتبة ملفات DXF والرسومات الجاهزة للقص',
      description:
        'استكشف قسماً مستقلاً لملفات القص الجاهزة (المشربيات، الزليج، الأبواب والصفائح الصناعية) مع البحث والتصفية حسب الصيغة دون إثقال الصفحة الرئيسية.',
      cta: 'فتح مكتبة DXF',
      formatsNote: 'الصيغ المتوفرة: DXF · CDR · SVG · PDF',
    },
    vectorsPage: {
      heading: 'مكتبة DXF والرسومات الصناعية',
      subheading:
        'ملفات متجهة جاهزة ومفحوصة لآلات الليزر فايبر وراوتر CNC وليزر CO2 والبلازما.',
      searchPlaceholder: 'ابحث عن تصميم، باب، مشربية، مرجع...',
      allFormats: 'جميع الصيغ',
      downloadBtn: 'تحميل الملف',
      dimensions: 'الأبعاد',
      machine: 'الآلة الموصى بها',
      downloadsCount: 'تحميل',
      seoLabel: 'توجيه SEO لمسار /vectors',
      seoNoIndexActive: 'noindex, follow مفعّل',
      seoIndexActive: 'index, follow مفعّل',
      prevPage: 'السابق',
      nextPage: 'التالي',
      pageOf: 'صفحة',
    },
    accessoriesPage: {
      kicker: 'المستهلكات وخدمة ما بعد البيع',
      heading: 'قطع غيار أصلية متوفرة بالدار البيضاء',
      subheading:
        'رؤوس القص، المبردات الصناعية، محركات القطع، العدسات وعقود الصيانة الوقائية لضمان استمرارية الإنتاج.',
      all: 'الكل',
      laser: 'الليزر والعدسات',
      cnc: 'محركات CNC',
      plasma: 'مستهلكات البلازما',
      sav: 'عقود الصيانة',
      orderWhatsapp: 'الطلب عبر واتساب',
      savBannerTitle: 'تحتاج قطعة غيار مستعجلة؟',
      savBannerText:
        'أرسل صورة القطعة عبر واتساب على +212 719-242064 للشحن في نفس اليوم من الدار البيضاء.',
    },
    productDetail: {
      backToCatalog: 'العودة إلى الكتالوج',
      specifications: 'المواصفات التقنية الكاملة',
      includedServices: [
        'التوصيل والتنسيق اللوجستي في جميع مدن المغرب',
        'التركيب والمعايرة الهندسية الدقيقة داخل ورشتكم',
        'تكوين شامل للمشغلين على البرامج والصيانة اليومية',
        'ضمان المصنع 12 شهراً مع دعم فني مباشر من الدار البيضاء',
      ],
      requestProforma: 'إنشاء فاتورة أولية Proforma',
      whatsappDirect: 'عرض سعر فوري عبر واتساب',
      bookDemo: 'حجز تجربة في الدار البيضاء',
      warrantyNote: 'يتم تأكيد السعر النهائي والشروط في الفاتورة الأولية الرسمية.',
    },
    proforma: {
      title: 'طلب فاتورة أولية (Devis Proforma)',
      subtitle:
        'احصل فوراً على ملخص فاتورة أولية قابلة للطباعة أو أرسلها مباشرة عبر واتساب.',
      machineLabel: 'الآلة المختارة',
      priceLabel: 'السعر التقديري',
      fullName: 'الاسم الكامل',
      company: 'الشركة / الورشة',
      city: 'مدينة التوصيل',
      sector: 'قطاع النشاط',
      phone: 'رقم الهاتف / الواتساب',
      notes: 'ملاحظات تقنية (المواد، السمك، التمويل...)',
      submitProforma: 'إنشاء ملخص الفاتورة الأولية',
      sendWhatsapp: 'إرسال عبر واتساب (+212 719-242064)',
      printSummary: 'طباعة / حفظ كـ PDF',
      readyTitle: 'ملخص الفاتورة الأولية جاهز للإرسال',
      readySubtitle: 'Maroc Génération Industrie — الدار البيضاء، المغرب',
      refPrefix: 'MGI-PF',
      validity: 'صلاحية العرض: 15 يوماً · ضمان 12 شهراً شامل',
      newQuote: 'تعديل البيانات',
      sectors: [
        'الصناعة المعدنية والصفائح',
        'النجارة وتجهيز الأثاث',
        'الإشهار واللوحات المضيئة',
        'البناء ومواد الخرسانة',
        'الميكانيك الدقيقة',
        'قطاع صناعي آخر',
      ],
    },
    contactPage: {
      kicker: 'التواصل والهندسة التجارية',
      heading: 'مخاطب واحد في الدار البيضاء لمشاريعكم الصناعية',
      subheading:
        'فواتير أولية، استشارات تقنية، تجارب في قاعة العرض أو قطع غيار: تواصلوا مباشرة مع فريقنا.',
      directLine: 'الخط الهاتفي الموحد',
      whatsappInstant: 'واتساب المبيعات وخدمة ما بعد البيع',
      showroomAddress: 'قاعة العرض بالدار البيضاء',
      hours: 'أوقات العمل',
      openQuote: 'فتح نموذج الفاتورة الأولية Proforma',
    },
    assistant: {
      buttonLabel: 'المساعد التقني',
      title: 'مساعد Maroc Génération Industrie',
      subtitle: 'استشارة CNC، الليزر، الأسعار وقاعة العرض بالدار البيضاء',
      welcome:
        'مرحباً بك. أنا المساعد التقني لـ Maroc Génération Industrie (الدار البيضاء). أخبرني بنوع المواد والسمك لأرشح لك الآلة المناسبة.',
      placeholder: 'مثال: ما هي قدرة ليزر الفايبر لقص حديد بسمك 12 مم؟',
      send: 'إرسال',
      quickPrompts: [
        'ليزر فايبر لقص فولاذ 12 مم',
        'سعر راوتر CNC بـ 4 رؤوس',
        'موعد في قاعة العرض بالدار البيضاء',
      ],
      errorFallback:
        'المساعد غير متاح مؤقتاً. تواصل مباشرة مع مهندسينا عبر واتساب على +212 719-242064.',
      whatsappShortcut: 'المتابعة عبر واتساب',
    },
    footer: {
      tagline:
        'الموزع والمجهز المرجعي للآلات الصناعية عالية الدقة بالمغرب. التوصيل، التركيب، التكوين وخدمة ما بعد البيع من الدار البيضاء.',
      quickLinks: 'روابط سريعة',
      categoriesTitle: 'الآلات والمعدات',
      showroomTitle: 'قاعة العرض بالدار البيضاء',
      copyright: '© Maroc Génération Industrie. جميع الحقوق محفوظة.',
    },
  },
};
