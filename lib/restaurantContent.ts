export type SupportedLang = "fa" | "en" | "de";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
};

export type MenuSection = {
  title: string;
  description: string;
  items: MenuItem[];
};

export type RestaurantContent = {
  brand: string;
  shortBrand: string;
  city: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    menu: string;
    reservations: string;
    contact: string;
    dashboard: string;
    login: string;
    profile: string;
    myReservations: string;
    logout: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    proof: string[];
  };
  highlights: Array<{
    title: string;
    description: string;
  }>;
  menuIntro: {
    title: string;
    subtitle: string;
    cta: string;
  };
  menuSections: MenuSection[];
  experiences: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      badge: string;
    }>;
  };
  reservation: {
    title: string;
    subtitle: string;
    steps: string[];
    moments: string[];
    policies: string[];
    cta: string;
  };
  contact: {
    title: string;
    subtitle: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    hoursLabel: string;
    hours: string[];
    mapHint: string;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  footer: {
    description: string;
    linksTitle: string;
    socialsTitle: string;
    reservationNote: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    menuCard: string;
    menuCardDesc: string;
    reservationsCard: string;
    reservationsCardDesc: string;
    operationsCard: string;
    operationsCardDesc: string;
    reportsCard: string;
    reportsCardDesc: string;
    usersCard: string;
    usersCardDesc: string;
    translationsCard: string;
    translationsCardDesc: string;
    unauthorizedTitle: string;
    unauthorizedText: string;
  };
};

const restaurantContent: Record<SupportedLang, RestaurantContent> = {
  fa: {
    brand: "Ember & Olive",
    shortBrand: "Ember",
    city: "Berlin Mitte",
    meta: {
      title: "Ember & Olive | رستوران مدرن با رزرو آنلاین",
      description:
        "وبسایت مدرن رستوران با منوی سه زبانه، رزرو میز، معرفی رویدادها، داشبورد مدیریتی و داده ساختاریافته برای گوگل.",
    },
    nav: {
      menu: "منو",
      reservations: "رزرو میز",
      contact: "تماس و موقعیت",
      dashboard: "داشبورد",
      login: "ورود",
      profile: "پروفایل",
      myReservations: "رزروهای من",
      logout: "خروج",
    },
    hero: {
      eyebrow: "Fine Casual Dining · Seasonal Menu · Three Languages",
      title: "تجربه ای مدرن، گرم و کاربرپسند برای هر وعده",
      subtitle:
        "این نسخه برای رستوران طراحی شده تا منو، رزرو، مناسبت های خصوصی، ساعات کاری، سئو و مدیریت داخلی را در یک تجربه منسجم کنار هم قرار دهد.",
      primaryCta: "دیدن منو",
      secondaryCta: "رزرو میز",
      proof: ["رزرو سریع", "سه زبانه", "سازگار با گوگل و موبایل"],
    },
    highlights: [
      {
        title: "منوی پویا و شفاف",
        description: "دسته بندی غذاها، آلرژن ها، پیشنهاد سرآشپز و آیتم های ویژه به شکلی واضح نمایش داده می شوند.",
      },
      {
        title: "رزرو هوشمند میز",
        description: "رزرو عادی، گروهی، مناسبت های خاص و private dining با جریان واضح و ظرفیت بندی شده پشتیبانی می شود.",
      },
      {
        title: "مدیریت عملیات رستوران",
        description: "ادمین، مدیر سالن و کارکنان می توانند منو، رزروها، مشتریان، ترجمه ها و گزارش ها را از یک داشبورد کنترل کنند.",
      },
    ],
    menuIntro: {
      title: "منویی که برای کشف شدن طراحی شده",
      subtitle: "هم برای کاربر ساده است و هم برای موتور جست وجو قابل درک؛ از پیش غذا تا دسر و نوشیدنی ویژه.",
      cta: "مشاهده کامل منو",
    },
    menuSections: [
      {
        title: "پیش غذاها",
        description: "شروعی سبک و جذاب",
        items: [
          {
            name: "کارپاچیو چغندر با پنیر بز",
            description: "چغندر تنوری، پنیر بز، پسته، روغن ریحان و پوست لیمو",
            price: "€12",
            tags: ["Vegetarian", "Chef Pick"],
          },
          {
            name: "میگوی آتشین",
            description: "میگو با کره چیلی، سیر کبابی و نان خمیرترش",
            price: "€16",
            tags: ["Seafood"],
          },
        ],
      },
      {
        title: "غذاهای اصلی",
        description: "متعادل بین طعم و ارائه",
        items: [
          {
            name: "مرغ دودی با سس لیمو",
            description: "مرغ آرام پز، پوره سیب زمینی، مارچوبه و سس لیموی برشته",
            price: "€24",
            tags: ["Popular"],
          },
          {
            name: "ریسوتوی قارچ جنگلی",
            description: "آربوریو، قارچ فصلی، پارمزان کهنه و روغن ترافل",
            price: "€21",
            tags: ["Vegetarian"],
          },
        ],
      },
      {
        title: "دسر و نوشیدنی ویژه",
        description: "پایانی لطیف و به یادماندنی",
        items: [
          {
            name: "موس شکلات تلخ",
            description: "موس شکلات 70 درصد، نمک دریایی و خامه وانیل",
            price: "€9",
          },
          {
            name: "موکتل زعفران و مرکبات",
            description: "زعفران، گریپ فروت، لیمو و تونیک سبک",
            price: "€8",
            tags: ["Signature"],
          },
        ],
      },
    ],
    experiences: {
      title: "تجربه هایی فراتر از یک وعده غذا",
      subtitle: "سایت رستوران باید فضا، سرویس و مناسبت ها را هم معرفی کند نه فقط آیتم های منو را.",
      items: [
        {
          title: "ناهار کاری سریع",
          description: "منوی کوتاه و سرویس سریع برای جلسات و قرارهای کاری.",
          badge: "Weekday",
        },
        {
          title: "شام امضای سرآشپز",
          description: "منوی فصلی با ارائه ویژه و تجربه شبانه کامل.",
          badge: "Signature",
        },
        {
          title: "رویداد خصوصی",
          description: "تولد، سالگرد، دورهمی شرکتی و رزرو بخشی از سالن با خدمات سفارشی.",
          badge: "Private Dining",
        },
      ],
    },
    reservation: {
      title: "رزرو باید ساده و مطمئن باشد",
      subtitle: "کاربر تاریخ، ساعت، تعداد نفرات، نوع مناسبت، آلرژی و یادداشت ویژه را در چند قدم روشن وارد می کند.",
      steps: [
        "انتخاب تاریخ، ساعت و تعداد مهمان",
        "ثبت ترجیحات غذایی و درخواست های ویژه",
        "تایید رزرو و دریافت وضعیت",
      ],
      moments: ["شام دونفره", "قرار کاری", "تولد و سالگرد", "رزرو گروهی"],
      policies: [
        "بازه های زمانی متفاوت برای ناهار و شام",
        "امکان دریافت بیعانه برای رویدادهای خاص",
        "مدیریت ظرفیت سالن، تراس و اتاق خصوصی",
      ],
      cta: "شروع رزرو",
    },
    contact: {
      title: "آدرس، ساعات کاری و اطلاعات تماس واضح",
      subtitle: "این اطلاعات با ساختار مناسب روی سایت نمایش داده می شوند تا گوگل هم راحت تر آن ها را بخواند.",
      addressLabel: "آدرس",
      address: "Rosenthaler Str. 18, 10119 Berlin, Germany",
      phoneLabel: "تلفن",
      phone: "+49 30 1234 5678",
      emailLabel: "ایمیل",
      email: "hello@emberandolive.com",
      hoursLabel: "ساعات کاری",
      hours: [
        "دوشنبه تا پنجشنبه: 12:00 تا 22:30",
        "جمعه و شنبه: 12:00 تا 23:30",
        "یکشنبه: 11:00 تا 21:00",
      ],
      mapHint: "آدرس، تلفن و ساعات کاری به شکل استاندارد برای سئو محلی آماده شده اند.",
    },
    faq: [
      {
        question: "آیا این سایت برای سه زبان آماده است؟",
        answer: "بله، مسیرها و محتوای اصلی برای فارسی، انگلیسی و آلمانی در نظر گرفته شده اند.",
      },
      {
        question: "آیا گوگل می تواند منو و اطلاعات رستوران را بهتر بشناسد؟",
        answer: "بله، داده ساختاریافته Restaurant و Menu برای این کار اضافه شده است.",
      },
      {
        question: "چه نقش های کاربری پیشنهاد می شود؟",
        answer: "ادمین، مدیر سالن، کارکنان و مشتری. هرکدام دسترسی متفاوت برای رزرو، منو و گزارش ها خواهند داشت.",
      },
    ],
    footer: {
      description: "رستورانی با طراحی مدرن، منوی فصلی، رزرو روان و زیرساخت مناسب برای رشد دیجیتال.",
      linksTitle: "لینک های مهم",
      socialsTitle: "شبکه های اجتماعی",
      reservationNote: "رزرو برای رویدادهای خصوصی و مناسبت ها نیز پشتیبانی می شود.",
    },
    dashboard: {
      title: "داشبورد مدیریت رستوران",
      subtitle: "مدیریت منو، رزروها، عملیات روزانه، کاربران و ترجمه ها از یک پنل واحد",
      menuCard: "مدیریت منو و آیتم ها",
      menuCardDesc: "دسته بندی غذاها، قیمت ها، توضیحات و آیتم های ویژه",
      reservationsCard: "مدیریت رزروها",
      reservationsCardDesc: "وضعیت رزرو، ظرفیت و درخواست های ویژه مهمان ها",
      operationsCard: "چیدمان و عملیات",
      operationsCardDesc: "میزها، فضاها، سرویس و آماده سازی شیفت ها",
      reportsCard: "گزارش ها و تحلیل",
      reportsCardDesc: "پیک رزرو، ظرفیت پر شده و عملکرد فروش",
      usersCard: "مدیریت کاربران",
      usersCardDesc: "نقش ها، دسترسی ها و پروفایل اعضای تیم",
      translationsCard: "مدیریت ترجمه ها",
      translationsCardDesc: "متن های چندزبانه سایت و منو",
      unauthorizedTitle: "دسترسی غیرمجاز",
      unauthorizedText: "شما اجازه دسترسی به این بخش مدیریتی را ندارید.",
    },
  },
  en: {
    brand: "Ember & Olive",
    shortBrand: "Ember",
    city: "Berlin Mitte",
    meta: {
      title: "Ember & Olive | Modern Restaurant with Online Reservations",
      description: "A modern restaurant website with a multilingual menu, table reservations, management dashboard, and Google-friendly structured data.",
    },
    nav: {
      menu: "Menu",
      reservations: "Reservations",
      contact: "Contact",
      dashboard: "Dashboard",
      login: "Login",
      profile: "Profile",
      myReservations: "My Reservations",
      logout: "Logout",
    },
    hero: {
      eyebrow: "Fine Casual Dining · Seasonal Menu · Three Languages",
      title: "A modern dining experience designed around clarity and delight",
      subtitle: "This restaurant site combines menu discovery, table reservations, private events, opening hours, SEO, and role-based operations in one polished flow.",
      primaryCta: "Explore Menu",
      secondaryCta: "Reserve a Table",
      proof: ["Fast reservations", "Three languages", "Google and mobile ready"],
    },
    highlights: [
      {
        title: "Clear multilingual menu",
        description: "Dishes, allergens, chef notes, and seasonal specials are grouped so guests can browse with confidence.",
      },
      {
        title: "Smart reservation flow",
        description: "Standard bookings, group dining, private events, and capacity-aware scheduling are all covered.",
      },
      {
        title: "Restaurant operations dashboard",
        description: "Admins, floor managers, and staff can manage menus, bookings, guests, reports, and translations from one place.",
      },
    ],
    menuIntro: {
      title: "A menu designed for discovery",
      subtitle: "Intuitive for guests and legible for search engines, from starters to desserts and signature drinks.",
      cta: "View Full Menu",
    },
    menuSections: [
      {
        title: "Starters",
        description: "A fresh and vibrant beginning",
        items: [
          {
            name: "Beet Carpaccio with Goat Cheese",
            description: "Roasted beetroot, whipped goat cheese, pistachio, basil oil, lemon zest",
            price: "€12",
            tags: ["Vegetarian", "Chef Pick"],
          },
          {
            name: "Fire Butter Prawns",
            description: "Prawns in chili butter with roasted garlic and sourdough",
            price: "€16",
            tags: ["Seafood"],
          },
        ],
      },
      {
        title: "Mains",
        description: "Balanced for flavor and comfort",
        items: [
          {
            name: "Smoked Chicken Supreme",
            description: "Slow-roasted chicken, potato puree, asparagus, charred lemon sauce",
            price: "€24",
            tags: ["Popular"],
          },
          {
            name: "Wild Mushroom Risotto",
            description: "Arborio rice, seasonal mushrooms, aged parmesan, truffle oil",
            price: "€21",
            tags: ["Vegetarian"],
          },
        ],
      },
      {
        title: "Desserts & Signature Drinks",
        description: "A memorable finish",
        items: [
          {
            name: "Dark Chocolate Mousse",
            description: "70% chocolate mousse, sea salt, vanilla cream",
            price: "€9",
          },
          {
            name: "Saffron Citrus Cooler",
            description: "Brewed saffron, grapefruit, lime, light tonic",
            price: "€8",
            tags: ["Signature"],
          },
        ],
      },
    ],
    experiences: {
      title: "Experiences beyond the plate",
      subtitle: "A strong restaurant website should present atmosphere, service formats, and occasions, not only menu items.",
      items: [
        {
          title: "Express business lunch",
          description: "Short-format lunch menu with efficient service for weekdays.",
          badge: "Weekday",
        },
        {
          title: "Chef signature dinner",
          description: "Seasonal evening service with elevated presentation and pairings.",
          badge: "Signature",
        },
        {
          title: "Private events",
          description: "Birthdays, anniversaries, company dinners, and semi-private bookings.",
          badge: "Private Dining",
        },
      ],
    },
    reservation: {
      title: "Reservations should feel effortless",
      subtitle: "Guests can select date, time, guest count, occasion, dietary notes, and special requests in a simple flow.",
      steps: [
        "Pick date, time, and guest count",
        "Add allergies, preferences, or celebration notes",
        "Confirm the booking and receive status updates",
      ],
      moments: ["Date night", "Business dinner", "Birthday", "Group booking"],
      policies: [
        "Different service windows for lunch and dinner",
        "Optional deposits for special occasions",
        "Capacity controls for dining room, terrace, and private room",
      ],
      cta: "Start Reservation",
    },
    contact: {
      title: "Location, hours, and contact details made clear",
      subtitle: "These details are also structured for machines so guests and Google can understand them faster.",
      addressLabel: "Address",
      address: "Rosenthaler Str. 18, 10119 Berlin, Germany",
      phoneLabel: "Phone",
      phone: "+49 30 1234 5678",
      emailLabel: "Email",
      email: "hello@emberandolive.com",
      hoursLabel: "Opening Hours",
      hours: ["Mon-Thu: 12:00-22:30", "Fri-Sat: 12:00-23:30", "Sun: 11:00-21:00"],
      mapHint: "Address, phone, and opening hours are structured for local SEO and Google visibility.",
    },
    faq: [
      {
        question: "Is the site ready for three languages?",
        answer: "Yes. The routes and core copy are ready for Persian, English, and German.",
      },
      {
        question: "Can Google understand the restaurant and menu better?",
        answer: "Yes. Restaurant and Menu structured data are included for that purpose.",
      },
      {
        question: "Which user roles are recommended?",
        answer: "Admin, floor manager, staff, and guest are strong defaults with separate access levels.",
      },
    ],
    footer: {
      description: "A restaurant concept with modern design, seasonal menus, smooth reservations, and infrastructure built for growth.",
      linksTitle: "Useful Links",
      socialsTitle: "Follow Us",
      reservationNote: "Private dining and special occasions are supported in the booking flow.",
    },
    dashboard: {
      title: "Restaurant Dashboard",
      subtitle: "Manage menus, reservations, daily operations, users, and multilingual content from one control center",
      menuCard: "Menu & Catalog",
      menuCardDesc: "Dish groups, pricing, descriptions, and chef specials",
      reservationsCard: "Reservations",
      reservationsCardDesc: "Booking states, capacity, and guest requests",
      operationsCard: "Layout & Operations",
      operationsCardDesc: "Tables, service zones, and shift readiness",
      reportsCard: "Reports & Insights",
      reportsCardDesc: "Peak times, filled capacity, and sales performance",
      usersCard: "Team Management",
      usersCardDesc: "Roles, permissions, and staff profiles",
      translationsCard: "Translations",
      translationsCardDesc: "Multilingual website and menu copy",
      unauthorizedTitle: "Access denied",
      unauthorizedText: "You do not have permission to view this management area.",
    },
  },
  de: {
    brand: "Ember & Olive",
    shortBrand: "Ember",
    city: "Berlin Mitte",
    meta: {
      title: "Ember & Olive | Modernes Restaurant mit Online-Reservierung",
      description: "Eine moderne Restaurant-Website mit mehrsprachiger Speisekarte, Tischreservierung, Dashboard und strukturierten Daten fur bessere Google-Erkennung.",
    },
    nav: {
      menu: "Speisekarte",
      reservations: "Reservierung",
      contact: "Kontakt",
      dashboard: "Dashboard",
      login: "Login",
      profile: "Profil",
      myReservations: "Meine Reservierungen",
      logout: "Logout",
    },
    hero: {
      eyebrow: "Fine Casual Dining · Saisonale Karte · Drei Sprachen",
      title: "Ein modernes Restauranterlebnis mit Klarheit und Warme",
      subtitle: "Die Website verbindet starke Gestaltung mit echter Funktion: Karte, Tischreservierung, Events, Offnungszeiten, SEO und operative Verwaltung.",
      primaryCta: "Speisekarte ansehen",
      secondaryCta: "Tisch reservieren",
      proof: ["Schnelle Reservierung", "Drei Sprachen", "Google- und mobilfreundlich"],
    },
    highlights: [
      {
        title: "Mehrsprachige Menu-Struktur",
        description: "Gerichte, Allergene, Empfehlungen des Kuchenchefs und saisonale Specials sind klar gruppiert.",
      },
      {
        title: "Intelligenter Reservierungsablauf",
        description: "Normale Buchungen, Gruppen, besondere Anlasse und Private Dining werden gemeinsam abgedeckt.",
      },
      {
        title: "Operatives Dashboard",
        description: "Admins, Serviceleitung und Team verwalten Menus, Reservierungen, Gaste, Reports und Ubersetzungen zentral.",
      },
    ],
    menuIntro: {
      title: "Eine Karte, die zum Entdecken einladt",
      subtitle: "Intuitiv fur Gaste und zugleich verstandlich fur Suchmaschinen.",
      cta: "Volle Karte offnen",
    },
    menuSections: [
      {
        title: "Vorspeisen",
        description: "Leicht und elegant",
        items: [
          {
            name: "Rote-Bete-Carpaccio mit Ziegenkase",
            description: "Ofenrote Bete, Ziegenkase, Pistazie, Basilikumol, Zitronenzeste",
            price: "€12",
            tags: ["Vegetarisch", "Chef Pick"],
          },
          {
            name: "Garnelen in Chili-Butter",
            description: "Garnelen mit Chili-Butter, gerostetem Knoblauch und Sauerteigbrot",
            price: "€16",
            tags: ["Seafood"],
          },
        ],
      },
      {
        title: "Hauptgange",
        description: "Ausgewogen in Geschmack und Komfort",
        items: [
          {
            name: "Geraucherte Hahenchenbrust",
            description: "Langsam gegartes Huhnchen, Kartoffelpuree, Spargel, Zitronensauce",
            price: "€24",
            tags: ["Beliebt"],
          },
          {
            name: "Risotto mit Waldpilzen",
            description: "Arborio-Reis, saisonale Pilze, gereifter Parmesan, Truffelol",
            price: "€21",
            tags: ["Vegetarisch"],
          },
        ],
      },
      {
        title: "Dessert & Signature Drinks",
        description: "Ein starker Abschluss",
        items: [
          {
            name: "Mousse au Chocolat",
            description: "Mousse aus 70% Schokolade, Meersalz, Vanillecreme",
            price: "€9",
          },
          {
            name: "Safran-Zitrus-Cooler",
            description: "Safran, Grapefruit, Limette und leichtes Tonic",
            price: "€8",
            tags: ["Signature"],
          },
        ],
      },
    ],
    experiences: {
      title: "Mehr als nur ein Essen",
      subtitle: "Eine moderne Restaurant-Website sollte Atmosphare, Serviceformate und reservierbare Momente sichtbar machen.",
      items: [
        {
          title: "Business Lunch",
          description: "Kompakte Mittagskarte und effizientes Timing fur Meetings.",
          badge: "Weekday",
        },
        {
          title: "Chef Signature Dinner",
          description: "Abendservice mit saisonaler Dramaturgie und Pairings.",
          badge: "Signature",
        },
        {
          title: "Private Events",
          description: "Geburtstage, Jubilaen, Firmenessen und exklusive Bereiche.",
          badge: "Private Dining",
        },
      ],
    },
    reservation: {
      title: "Reservierungen sollen einfach sein",
      subtitle: "Gaste wahlen Zeit, Personenzahl, Anlass, Ernahrungswunsche und Notizen in einem klaren Ablauf.",
      steps: [
        "Datum, Uhrzeit und Gastezahl wahlen",
        "Allergien, Wunsche oder Anlass erganzen",
        "Reservierung bestatigen und Status erhalten",
      ],
      moments: ["Date Night", "Business Dinner", "Geburtstag", "Gruppenreservierung"],
      policies: [
        "Unterschiedliche Servicefenster fur Lunch und Dinner",
        "Optionale Anzahlung fur besondere Events",
        "Kapazitatssteuerung fur Gastraum, Terrasse und Private Room",
      ],
      cta: "Reservierung starten",
    },
    contact: {
      title: "Standort, Offnungszeiten und Kontakt klar sichtbar",
      subtitle: "Diese Informationen werden auch strukturiert ausgegeben, damit Gaste und Google sie schneller verstehen.",
      addressLabel: "Adresse",
      address: "Rosenthaler Str. 18, 10119 Berlin, Germany",
      phoneLabel: "Telefon",
      phone: "+49 30 1234 5678",
      emailLabel: "E-Mail",
      email: "hello@emberandolive.com",
      hoursLabel: "Offnungszeiten",
      hours: ["Mo-Do: 12:00-22:30", "Fr-Sa: 12:00-23:30", "So: 11:00-21:00"],
      mapHint: "Adresse, Telefon und Offnungszeiten sind fur Local SEO und Google vorbereitet.",
    },
    faq: [
      {
        question: "Ist die Website fur drei Sprachen vorbereitet?",
        answer: "Ja. Routen und Kerninhalte sind fur Persisch, Englisch und Deutsch angelegt.",
      },
      {
        question: "Kann Google Menu und Restaurant besser verstehen?",
        answer: "Ja. Strukturierte Daten fur Restaurant und Menu sind enthalten.",
      },
      {
        question: "Welche Rollen sind sinnvoll?",
        answer: "Admin, Serviceleitung, Team und Gast sind ein guter Ausgangspunkt mit getrennten Rechten.",
      },
    ],
    footer: {
      description: "Ein Restaurantkonzept mit moderner Gestaltung, saisonaler Kuche, reibungsloser Reservierung und Infrastruktur fur Wachstum.",
      linksTitle: "Wichtige Links",
      socialsTitle: "Social Media",
      reservationNote: "Private Dining und besondere Anlasse sind im Reservierungsfluss mitgedacht.",
    },
    dashboard: {
      title: "Restaurant-Dashboard",
      subtitle: "Menus, Reservierungen, Tagesgeschaft, Nutzer und mehrsprachige Inhalte zentral steuern",
      menuCard: "Menu & Sortiment",
      menuCardDesc: "Gerichte, Preise, Beschreibungen und Chef Specials",
      reservationsCard: "Reservierungen",
      reservationsCardDesc: "Buchungsstatus, Kapazitat und Gastwunsche",
      operationsCard: "Layout & Betrieb",
      operationsCardDesc: "Tische, Servicezonen und Schichtvorbereitung",
      reportsCard: "Reports & Insights",
      reportsCardDesc: "Stosszeiten, Auslastung und Verkaufsleistung",
      usersCard: "Teamverwaltung",
      usersCardDesc: "Rollen, Rechte und Mitarbeiterprofile",
      translationsCard: "Ubersetzungen",
      translationsCardDesc: "Mehrsprachige Website- und Menutexte",
      unauthorizedTitle: "Kein Zugriff",
      unauthorizedText: "Sie haben keine Berechtigung fur diesen Verwaltungsbereich.",
    },
  },
};

export function getRestaurantContent(lang: string): RestaurantContent {
  return restaurantContent[(lang as SupportedLang) || "en"] ?? restaurantContent.en;
}

export function buildRestaurantSchema(lang: string) {
  const content = getRestaurantContent(lang);

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: content.brand,
    description: content.meta.description,
    servesCuisine: ["Modern European", "Seasonal", "Vegetarian Friendly"],
    priceRange: "$$",
    telephone: content.contact.phone,
    email: content.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rosenthaler Str. 18",
      addressLocality: "Berlin",
      postalCode: "10119",
      addressCountry: "DE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "12:00",
        closes: "22:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "12:00",
        closes: "23:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "11:00",
        closes: "21:00",
      },
    ],
    acceptsReservations: true,
    areaServed: "Berlin",
    availableLanguage: ["fa", "en", "de"],
    sameAs: [
      "https://www.instagram.com/emberandolive/",
      "https://www.facebook.com/emberandolive",
    ],
  };
}

export function buildMenuSchema(lang: string) {
  const content = getRestaurantContent(lang);

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${content.brand} Menu`,
    hasMenuSection: content.menuSections.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      description: section.description,
      hasMenuItem: section.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: item.price.replace("€", ""),
        },
      })),
    })),
  };
}
