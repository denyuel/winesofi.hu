export const SITE_DATA = {
  brand: {
    name: 'Wine&Sofi',
    taglineHu: 'Badacsonyi Butikborászat',
    taglineEn: 'Badacsony Boutique Winery',
    winemaker: 'Laposa Zsófia',
    siteUrl: 'https://winesofi.hu',
    copyrightYear: '2026',
    credit: {
      labelHu: 'Készítette:',
      labelEn: 'Crafted by:',
      name: 'Borbás Webdesign',
      url: 'https://borbaswebdesign.hu/',
      logo: '/images/site/borbas-webdesign-white.png'
    }
  },
  contact: {
    phoneDisplay: '+36 20 505 1607',
    phoneHref: 'tel:+36205051607',
    whatsappHref: 'https://wa.me/36205051607',
    emailPrimary: 'zsofialaposa@gmail.com',
    emailOrders: 'winesofi@gmail.com',
    address: '8261 Badacsonytomaj, Római út 197/1.',
    gps: '46.789741, 17.492469',
    mapsUrl: 'https://maps.app.goo.gl/gMEKvxuSApKKU5Bb7',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=46.789741,17.492469&hl=hu&z=13&output=embed',
    facebookUrl: 'https://www.facebook.com/people/WineSofi/100063848108657/',
    instagramUrl: 'https://www.instagram.com/winesofi/',
    vineroofUrl: 'https://www.vineroof.hu/',
    formsparkId: 'DXGfC3vR5'
  },
  analytics: {
    ga4Id: 'G-SN67F4C0BN',
    gtmId: 'GTM-T94S4WTZ',
    metaPixelId: '' // Illeszd be a Meta Pixel azonosítót (pl. '123456789012345') élesítéskor
  },
  commerce: {
    currency: 'HUF',
    freeGiftWrapMinWines: 3,
    freeShippingMinHuf: 35000,
    courierFeeHuf: 1990,
    pickupLocations: {
      hu: [
        { id: 'pickup_badacsony', label: 'Badacsony (8261 Badacsonytomaj, Római út 197/1.) — Ingyenes' },
        { id: 'pickup_budapest', label: 'Budapest (előzetes egyeztetéssel) — Ingyenes' },
        { id: 'pickup_szeged', label: 'Szeged (előzetes egyeztetéssel) — Ingyenes' }
      ],
      en: [
        { id: 'pickup_badacsony', label: 'Badacsony (8261 Badacsonytomaj, Római út 197/1.) — Free' },
        { id: 'pickup_budapest', label: 'Budapest (by prior arrangement) — Free' },
        { id: 'pickup_szeged', label: 'Szeged (by prior arrangement) — Free' }
      ]
    }
  },
  routePairs: {
    '/': '/en',
    '/borok': '/en/wines',
    '/kepzesek': '/en/education',
    '/szaktanacsadas': '/en/consultancy',
    '/blog': '/en/blog',
    '/kapcsolat': '/en/contact',
    '/rendeles-sikeres': '/en/order-success',
    '/post/ciklikussag-hogyan-ebred-a-szolo': '/post/cyclicality-how-the-vine-awakens',
    '/post/aranyszinu-sargasag-mit-mesel-az-ueltetveny': '/post/flavescence-doree-what-does-the-vineyard-tell-us',
    '/post/szuereti-idopont': '/post/harvesting',
    '/post/fenyiz-hogyan-hat-a-feny-a-borra': '/post/light-taste-when-sunlight-affects-wine',
    '/post/szelid-metszes': '/post/soft-pruning',
    '/post/mi-toertenik-nyaron-a-szoloben': '/post/what-happens-in-the-vineyard-in-summer'
  },
  images: {
    logo: '/images/site/logo.svg',
    heroBg: '/images/site/hero-bg.png',
    narrowHeroBg: '/images/site/narrow-hero-bg.png',
    bioPhoto: '/images/site/index-bio-photo.jpg',
    educationImg: '/images/site/index-post-left.jpg',
    consultancyImg: '/images/site/index-post-right.jpg',
    contactPhoto: '/images/site/contact.jpg',
    facebookIcon: '/images/site/facebook.svg',
    instagramIcon: '/images/site/instagram.svg',
    gbFlag: '/images/site/gb.svg',
    huFlag: '/images/site/hu.svg',
    ogImage: '/logo.png'
  },
  nav: {
    hu: [
      { label: 'Kezdőlap', href: '/' },
      { label: 'Borbutik', href: '/borok' },
      { label: 'Képzések', href: '/kepzesek' },
      { label: 'Szaktanácsadás', href: '/szaktanacsadas' },
      { label: 'Blog', href: '/blog' },
      { label: 'Kapcsolat', href: '/kapcsolat' }
    ],
    en: [
      { label: 'Home', href: '/en' },
      { label: 'Wine Boutique', href: '/en/wines' },
      { label: 'Education', href: '/en/education' },
      { label: 'Consultancy', href: '/en/consultancy' },
      { label: 'Blog', href: '/en/blog' },
      { label: 'Contact', href: '/en/contact' }
    ]
  },
  hero: {
    hu: {
      eyebrow: 'Badacsony-hegy · Vulkáni Terroir · Limitált Palackszám',
      title: 'Wine&Sofi —',
      titleAccent: 'kézműves badacsonyi butikborászat',
      subtitle: 'Egyedi, számozott fehérborok a Badacsony bazaltos lejtőiről, Laposa Zsófi nemzetközi borászati tapasztalatával. Fajtánként mindössze 1200–1800 palack, közvetlenül a pincéből.',
      primaryCta: { label: 'Borbutik & Rendelés', href: '/borok' },
      bundleCta: { label: '3-as Kóstolócsomag (17 700 Ft)', action: 'add-tasting-bundle' },
      highlights: [
        'Számozott, limitált tételek',
        '3 bortól ingyenes díszdoboz',
        'Online kártya & személyes átvétel',
        'Badacsony · Budapest · Szeged'
      ],
      bottles: [
        { name: 'Fiora 2023', grape: 'Furmint', colorClass: 'bg-fiora_red', image: '/images/site/fiora-2023.png', price: '5 900 Ft' },
        { name: 'Lunara 2022', grape: 'Olaszrizling', colorClass: 'bg-lunara_green', image: '/images/site/lunara-2022.png', price: '4 900 Ft' },
        { name: 'Lunessa 2022', grape: 'Hordóválogatás', colorClass: 'bg-lunessa_gold', image: '/images/site/lunessa-2022.png', price: '6 900 Ft' }
      ]
    },
    en: {
      eyebrow: 'Badacsony Hill · Volcanic Terroir · Limited Editions',
      title: 'Wine&Sofi —',
      titleAccent: 'artisanal boutique winery in Badacsony',
      subtitle: 'Unique, numbered white wines from the basalt slopes of Badacsony, crafted with Zsófia Laposa’s international winemaking heritage. Only 1,200–1,800 bottles per vintage, direct from the cellar.',
      primaryCta: { label: 'Shop Wine Boutique', href: '/en/wines' },
      bundleCta: { label: '3-Bottle Tasting Box (17,700 Ft)', action: 'add-tasting-bundle' },
      highlights: [
        'Numbered limited vintages',
        'Free gift box with 3+ bottles',
        'Card checkout & local pickup',
        'Badacsony · Budapest · Szeged'
      ],
      bottles: [
        { name: 'Furmint 2023', grape: 'Fiora', colorClass: 'bg-fiora_red', image: '/images/site/fiora-2023.png', price: '5,900 HUF' },
        { name: 'Welschriesling 2022', grape: 'Lunara', colorClass: 'bg-lunara_green', image: '/images/site/lunara-2022.png', price: '4,900 HUF' },
        { name: 'Barrel Selection 2022', grape: 'Lunessa', colorClass: 'bg-lunessa_gold', image: '/images/site/lunessa-2022.png', price: '6,900 HUF' }
      ]
    }
  },
  homeSections: {
    hu: {
      winesEyebrow: 'Borbutik & Válogatás',
      winesTitle: 'Limitált évjáratok egyenesen Badacsonyból',
      winesSubtitle: 'Vulkáni bazalt, balatoni napsütés és kézműves odafigyelés minden palackban.',
      bundleBanner: {
        badge: 'Legnépszerűbb választás · Ajándék díszdobozzal',
        title: 'Badacsonyi Kóstolócsomag (3 × 0,75 l)',
        description: 'Fiora 2023 Furmint + Lunara 2022 Olaszrizling + Lunessa 2022 Hordóválogatás — az elegáns díszcsomagolást ingyen adjuk hozzá!',
        price: '17 700 Ft',
        ctaLabel: 'Csomag a kosárba',
        detailsLabel: 'Összes termék megtekintése'
      },
      bio: {
        eyebrow: 'A borász & a filozófia',
        name: 'Laposa Zsófia',
        role: 'Alapító & Borász',
        paragraphs: [
          'Üdvözöllek! Zsófi vagyok, a WineSofi butikborászat alapítója. Szakmai tanulmányaimat a Kertészeti Egyetemen, Valenciában és Bordeaux-ban végeztem, majd dolgoztam Kaliforniában, Burgundiában, Elzászban, Észak-Olaszországban és a családi Laposa Birtoknál.',
          '2021-ben döntöttem úgy, hogy saját utat választok: így született meg Badacsonyban a kis szériás, természetközeli borokat készítő WineSofi butikborászat.'
        ],
        quote: '„Egy pohár borban érezhető az éghajlat, a talaj, a napsütötte órák száma, az évjárat sajátosságai és a természet maga. Az ember akkor kerül összhangba önmagával, amikor összhangba kerül a természettel.”',
        pillars: [
          { title: 'Vulkáni Terroir', text: 'Bazaltos talaj és balatoni mikroklíma adja boraink feszes, ásványos karakterét.' },
          { title: 'Kis Széria (483–1823 palack)', text: 'Minden tétel egyedi, számozott évjárat — nincs tömeggyártás.' }
        ],
        cta: { label: 'Kapcsolatfelvétel Zsófival', href: '/kapcsolat' }
      },
      experiencesEyebrow: 'Tudás & Élmény',
      experiencesTitle: 'Kurzusok és borászati szaktanácsadás',
      experiences: [
        {
          category: 'Borászati',
          title: 'Képzések',
          text: 'Egyedi, személyre szabott borászati kurzusok 4–8 fős csoportok részére Badacsonyban — szelíd metszéstől a professzionális kóstolásig.',
          image: '/images/site/index-post-left.jpg',
          href: '/kepzesek',
          cta: 'Kurzusok részletei'
        },
        {
          category: 'Borászati',
          title: 'Szaktanácsadás',
          text: 'Technológiai tervezés, termékstruktúra és figyelemfelkeltő borászati arculat kialakítása pincészetek számára.',
          image: '/images/site/index-post-right.jpg',
          href: '/szaktanacsadas',
          cta: 'Tanácsadás részletei'
        }
      ],
      blogEyebrow: 'Napló a szőlőhegyről',
      blogTitle: 'Kiemelt borászati írások',
      blogCta: 'Összes blogbejegyzés',
      contactEyebrow: 'Közvetlen egyeztetés',
      contactTitle: 'Kérdésed van, vagy céges ajándékot keresel?',
      contactSubtitle: 'Hívj bizalommal közvetlenül, írj WhatsAppon, vagy küldj üzenetet az alábbi űrlapon!'
    },
    en: {
      winesEyebrow: 'Wine Boutique & Selection',
      winesTitle: 'Limited vintages direct from Badacsony',
      winesSubtitle: 'Volcanic basalt, Lake Balaton sunshine, and artisanal care in every numbered bottle.',
      bundleBanner: {
        badge: 'Most Popular · Free Gift Wrapping Included',
        title: 'Badacsony Tasting Trio (3 × 0.75 l)',
        description: 'Furmint 2023 + Welschriesling 2022 + Welschriesling Barrel Selection 2022 — elegant gift box included free of charge!',
        price: '17,700 HUF',
        ctaLabel: 'Add Trio to Cart',
        detailsLabel: 'View all products'
      },
      bio: {
        eyebrow: 'Winemaker & Philosophy',
        name: 'Zsófia Laposa',
        role: 'Founder & Winemaker',
        paragraphs: [
          'Welcome! I am Zsófi, founder of WineSofi Boutique Winery. After studying at the University of Horticulture in Budapest, Valencia, and Bordeaux, I worked in California, Burgundy, Alsace, Northern Italy, and at Laposa Estate.',
          'In 2021, I chose my own path in Badacsony, creating small-batch, nature-driven volcanic wines.'
        ],
        quote: '“A glass of wine reflects the climate, the soil, the hours of sunshine, the vintage, and nature itself. A person achieves harmony with themselves when they are in harmony with nature.”',
        pillars: [
          { title: 'Volcanic Terroir', text: 'Basalt-rich slopes and Lake Balaton breezes create crisp, mineral white wines.' },
          { title: 'Micro-Lots (483–1,823 bottles)', text: 'Every release is individually numbered — crafted for true wine lovers.' }
        ],
        cta: { label: 'Get in touch with Zsófi', href: '/en/contact' }
      },
      experiencesEyebrow: 'Knowledge & Experience',
      experiencesTitle: 'Winery courses and consultancy',
      experiences: [
        {
          category: 'Winery',
          title: 'Education',
          text: 'Tailored hands-on winemaking courses for groups of 4–8 in Badacsony — from soft pruning to professional tasting.',
          image: '/images/site/index-post-left.jpg',
          href: '/en/education',
          cta: 'Explore courses'
        },
        {
          category: 'Winery',
          title: 'Consultancy',
          text: 'Technological planning, portfolio optimization, and bespoke brand design for ambitious wineries.',
          image: '/images/site/index-post-right.jpg',
          href: '/en/consultancy',
          cta: 'Explore consultancy'
        }
      ],
      blogEyebrow: 'Vineyard Journal',
      blogTitle: 'Featured stories from Badacsony',
      blogCta: 'All blog posts',
      contactEyebrow: 'Direct Contact',
      contactTitle: 'Questions or corporate gift inquiries?',
      contactSubtitle: 'Call directly, message on WhatsApp, or send a note using the form below.'
    }
  },
  products: {
    hu: [
      {
        id: 'tasting-trio-2026',
        handle: 'badacsonyi-kostolocsomag-3',
        category: 'bundle',
        isWine: false,
        wineBottlesIncluded: 3,
        isBundle: true,
        bundleItems: ['2023-winesofi-badacsony-furmint', '2022-olaszrizling', '2022-olaszrizling-hordovalogatas'],
        badge: 'Ajánlott csomag · Díszdoboz ajándékba',
        title: 'Badacsonyi Kóstolócsomag (3 bor + Díszdoboz)',
        meta: '3 × 0,75 l · Fiora + Lunara + Lunessa',
        description: 'A teljes Wine&Sofi borélmény egy csomagban: a friss Fiora 2023 Furmint, a gyümölcsös Lunara 2022 Olaszrizling és a hordós Lunessa 2022 — az elegáns díszcsomagolást ajándékba adjuk hozzá!',
        price: 17700,
        outOfStock: false,
        image: '/images/products/diszcsomagolas.png'
      },
      {
        id: '9596921872731',
        handle: '2023-winesofi-badacsony-furmint',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1823 számozott palack',
        title: 'Fiora 2023',
        meta: 'Badacsonyi Furmint · 0,75 l · Száraz fehér',
        description: 'Friss, fiatalos badacsonyi Furmint körte és üde virágos aromákkal, a vulkanikus bazaltos talaj feszes ásványosságával ötvözve.',
        price: 5900,
        outOfStock: false,
        image: '/images/products/2023-winesofi-badacsony-furmint.png'
      },
      {
        id: '9365696282971',
        handle: '2022-olaszrizling',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1657 számozott palack',
        title: 'Lunara 2022',
        meta: 'Badacsonyi Olaszrizling · 0,75 l · Száraz fehér',
        description: 'Könnyed, üde és gyümölcsös Olaszrizling bodza, mangó, sárgabarack és zöldalma jegyekkel, stabil szerkezettel.',
        price: 4900,
        outOfStock: false,
        image: '/images/products/2022-olaszrizling.png'
      },
      {
        id: '9365699559771',
        handle: '2022-olaszrizling-hordovalogatas',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1278 palack · 6 hó hordó',
        title: 'Lunessa 2022',
        meta: 'Olaszrizling Hordóválogatás · 0,75 l',
        description: '6 hónapig 10 hektoliteres ászok hordóban érlelt prémium Olaszrizling gazdag ásványossággal és érett, mézes-diós aromákkal.',
        price: 6900,
        outOfStock: false,
        image: '/images/products/2022-olaszrizling-hordovalogatas.png'
      },
      {
        id: '9365702836571',
        handle: '2021-winesofi-keknyelu',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '483 palack · Első évjárat',
        title: 'Contessa 2021',
        meta: 'Badacsonyi Kéknyelű · 0,75 l',
        description: 'A butikborászat első évjárata, öreg tőkék mély, barackos-citrusos, virágos ízrétegeivel. Ez az évjárat sajnos elfogyott.',
        price: 7900,
        outOfStock: true,
        image: '/images/products/2021-winesofi-keknyelu.png'
      },
      {
        id: '9596891332955',
        handle: 'dr-laposa-jozsef-badacsony-a-magyar-borvidekek-ekessege',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: '300+ fotó · Album',
        title: 'Dr. Laposa József – Badacsony',
        meta: 'A magyar borvidékek ékessége (Könyv)',
        description: 'Dr. Laposa József átfogó könyve a Badacsonyi borvidék történetéről a kelták korától napjainkig, több mint 300 képpel. Tökéletes ajándék!',
        price: 8900,
        outOfStock: false,
        image: '/images/products/dr-laposa-jozsef-badacsony-a-magyar-borvidekek-ekessege.png'
      },
      {
        id: '9596915122523',
        handle: 'gift-package-copy',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        requiresWineInCart: true,
        badge: 'Kiegészítő · Bor mellé',
        title: 'Ajándékcsomag (2 pohár + díszek)',
        meta: 'Bor nélkül nem rendelhető',
        description: '2 elegáns logózott borospohár, egyedi díszek és díszcsomagolás (az ár a bort nem tartalmazza — válassz hozzá bort a kosárba!).',
        price: 8000,
        outOfStock: false,
        image: '/images/products/gift-package-copy.png'
      },
      {
        id: '9596903227739',
        handle: 'diszcsomagolas',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        isGiftWrap: true,
        badge: '3+ bortól ingyenes',
        title: 'Prémium Díszcsomagolás',
        meta: 'Ajándék min. 3 palack borhoz',
        description: 'Legalább 3 palack bor rendelése esetén teljesen ingyenesen választható díszdoboz. A kosár automatikusan engedélyezi 3 palacktól.',
        price: 0,
        outOfStock: false,
        image: '/images/products/diszcsomagolas.png'
      },
      {
        id: '9514694607195',
        handle: 'wine-sofi-borospohar',
        category: 'glass',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: '40,5 cL',
        title: 'Wine&Sofi borospohár',
        meta: '1 db logózott kóstolópohár',
        description: 'Elegáns, Wine&Sofi logóval ellátott 40,5 cL-es kóstoló borospohár.',
        price: 1900,
        outOfStock: false,
        image: '/images/products/wine-sofi-borospohar.png'
      },
      {
        id: '9514696540507',
        handle: 'wine-sofi-borospohar-6-db',
        category: 'glass',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: '6 darabos szett',
        title: 'Wine&Sofi borospohár – 6 db',
        meta: '6 × 40,5 cL kedvezményes szett',
        description: 'Hat darabos Wine&Sofi logózott borospohár készlet (40,5 cL) otthoni borkóstolókhoz és vendéglátáshoz.',
        price: 9900,
        outOfStock: false,
        image: '/images/products/wine-sofi-borospohar-6-db.jpg'
      }
    ],
    en: [
      {
        id: 'tasting-trio-2026-en',
        handle: 'badacsony-tasting-trio-3',
        category: 'bundle',
        isWine: false,
        wineBottlesIncluded: 3,
        isBundle: true,
        bundleItems: ['2023-winesofi-badacsony-furmint-copy', 'winesofi-2022-vintage-olaszrizling', 'winesofi-2022-barrel-selection-olaszrizling'],
        badge: 'Recommended Trio · Free Gift Box',
        title: 'Badacsony Tasting Trio (3 Wines + Gift Box)',
        meta: '3 × 0.75 l · Furmint + Welschriesling + Barrel Selection',
        description: 'The signature Wine&Sofi experience in one curated box: Furmint 2023, Welschriesling 2022, and Barrel Selection 2022 — with complimentary gift wrapping!',
        price: 17700,
        outOfStock: false,
        image: '/images/products/diszcsomagolas-copy.png'
      },
      {
        id: '9596923150683',
        handle: '2023-winesofi-badacsony-furmint-copy',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1,823 numbered bottles',
        title: 'Furmint 2023',
        meta: 'Badacsony Furmint · 0.75 l · Dry White',
        description: 'A fresh, youthful Badacsony Furmint highlighted by pear and lively floral aromas, enriched by distinctive volcanic basalt minerality.',
        price: 5900,
        outOfStock: false,
        image: '/images/products/2023-winesofi-badacsony-furmint-copy.png'
      },
      {
        id: '9457752342875',
        handle: 'winesofi-2022-vintage-olaszrizling',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1,657 numbered bottles',
        title: 'Welschriesling 2022',
        meta: 'Badacsony Olaszrizling · 0.75 l · Dry White',
        description: 'Freshness and fruitiness in harmony with elderflower, mango, apricot, and green apple notes over a crisp volcanic structure.',
        price: 4900,
        outOfStock: false,
        image: '/images/products/winesofi-2022-vintage-olaszrizling.png'
      },
      {
        id: '9457751228763',
        handle: 'winesofi-2022-barrel-selection-olaszrizling',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '1,278 bottles · 6 mo oak',
        title: 'Welschriesling Barrel Selection 2022',
        meta: 'Oak-Aged Olaszrizling · 0.75 l',
        description: 'Rich minerality and mature honey-nut complexity thanks to 6 months of aging in 10-hectoliter traditional oak barrels.',
        price: 6900,
        outOfStock: false,
        image: '/images/products/winesofi-2022-barrel-selection-olaszrizling.png'
      },
      {
        id: '9454030160219',
        handle: '2021-winesofi-keknyelu-eng',
        category: 'wine',
        isWine: true,
        wineBottlesIncluded: 1,
        badge: '483 bottles · First Vintage',
        title: 'Blue stem 2021',
        meta: 'Badacsony Kéknyelű · 0.75 l',
        description: 'Our boutique winery’s inaugural 2021 vintage from old Kéknyelű vines. Currently sold out.',
        price: 7900,
        outOfStock: true,
        image: '/images/products/2021-winesofi-keknyelu-eng.png'
      },
      {
        id: '9596896641371',
        handle: 'dr-laposa-jozsef-badacsony-a-magyar-borvidekek-ekessege-copy',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: '300+ photos · Hardcover',
        title: 'Dr. József Laposa – Badacsony',
        meta: 'The Jewel of Hungarian Wine Regions (Book)',
        description: 'The fascinating history of viticulture on Badacsony Hill from the Celts to today, featuring over 300 images. A wonderful gift!',
        price: 8900,
        outOfStock: false,
        image: '/images/products/dr-laposa-jozsef-badacsony-a-magyar-borvidekek-ekessege-copy.png'
      },
      {
        id: '9596914598235',
        handle: 'gift-package',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        requiresWineInCart: true,
        badge: 'Add-on · Requires wine',
        title: 'Gift Package (2 glasses + decor)',
        meta: 'Sold together with wine',
        description: 'Includes 2 embossed Wine&Sofi wine glasses, bespoke decorations, and gift wrapping (please select wine bottles separately).',
        price: 8000,
        outOfStock: false,
        image: '/images/products/gift-package.png'
      },
      {
        id: '9596904472923',
        handle: 'diszcsomagolas-copy',
        category: 'gift',
        isWine: false,
        wineBottlesIncluded: 0,
        isGiftWrap: true,
        badge: 'Free with 3+ wines',
        title: 'Luxury Gift Wrapping',
        meta: 'Complimentary with 3+ bottles',
        description: 'Available free of charge when selecting 3 or more bottles of wine. Automatically unlocked in your cart.',
        price: 0,
        outOfStock: false,
        image: '/images/products/diszcsomagolas-copy.png'
      },
      {
        id: '9596878389595',
        handle: 'wine-sofi-borospohar-copy',
        category: 'glass',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: '40.5 cL',
        title: 'Wine&Sofi Wine Glass',
        meta: '1 pc logo-embossed glass',
        description: 'Elegant 40.5 cL tasting wine glass embossed with the Wine&Sofi logo.',
        price: 1900,
        outOfStock: false,
        image: '/images/products/wine-sofi-borospohar-copy.png'
      },
      {
        id: '9596881437019',
        handle: 'wine-sofi-borospohar-6-db-copy',
        category: 'glass',
        isWine: false,
        wineBottlesIncluded: 0,
        badge: 'Set of 6',
        title: 'Wine&Sofi Wine Glass – 6 pc',
        meta: '6 × 40.5 cL Tasting Set',
        description: 'Set of 6 logo-embossed 40.5 cL tasting glasses for home tastings and dinner parties.',
        price: 9900,
        outOfStock: false,
        image: '/images/products/wine-sofi-borospohar-6-db-copy.jpg'
      }
    ]
  },
  b2b: {
    hu: {
      eyebrow: 'Céges Ajándékozás & Rendezvények',
      title: 'Nagyobb tételt vagy céges partnerajándékot keresel?',
      description: '10, 50 vagy akár 200+ palackos egyedi csomagajánlatok céges partnereknek, év végi ajándékozásra vagy csapatépítőre — egyedi kísérőkártyával és ÁFÁ-s számlával.',
      ctaLabel: 'Céges ajánlatot kérek',
      prefillText: 'Kedves Zsófi!\n\nCéges ajándékcsomag / nagyobb mennyiségű borrendelés kapcsán szeretnék egyedi ajánlatot kérni (kb. [X] palack / csomag).'
    },
    en: {
      eyebrow: 'Corporate Gifting & Events',
      title: 'Looking for corporate gifts or bulk wine orders?',
      description: 'Tailored packages of 10 to 200+ bottles for business partners, holiday gifting, or company events — with custom greeting notes and VAT invoice.',
      ctaLabel: 'Request Corporate Quote',
      prefillText: 'Dear Zsófi,\n\nI would like to request a custom quote for corporate wine gifts / bulk order (approx. [X] bottles).'
    }
  },
  legal: {
    hu: {
      imprint: {
        title: 'Impresszum & Üzemeltető',
        paragraphs: [
          'Márkanév: Wine&Sofi Butikborászat — Laposa Zsófia',
          'Székhely / Pince: 8261 Badacsonytomaj, Római út 197/1.',
          'Telefonszám: +36 20 505 1607',
          'E-mail: zsofialaposa@gmail.com (borrendelés: winesofi@gmail.com)',
          'Tárhely és infrastruktúra: Cloudflare Pages (Cloudflare, Inc.)'
        ],
        link: { label: 'Megnyitás Google Térképen', href: 'https://maps.app.goo.gl/gMEKvxuSApKKU5Bb7' }
      },
      shipping: {
        title: 'Szállítási & Fizetési feltételek',
        paragraphs: [
          'Személyes átvétel (0 Ft): Badacsonyban, Budapesten és Szegeden előzetes telefonos vagy e-mailes egyeztetést követően ingyenes.',
          'Országos kiszállítás: Futárszolgálattal Magyarország teljes területére 1 990 Ft díjjal, 35 000 Ft feletti rendelés esetén ingyenes.',
          'Fizetési módok: Online bankkártyás fizetés (Stripe / Apple Pay / Google Pay), előre utalás vagy személyes átvételkor egyeztetett módon.',
          'Díszcsomagolás: Legalább 3 palack bor rendelése esetén a díszcsomagolás ajándék (0 Ft).',
          'Korhatár: Weboldalunk és borértékesítésünk kizárólag 18. életévüket betöltött személyek számára érhető el.'
        ]
      },
      privacy: {
        title: 'Adatkezelési tájékoztató',
        paragraphs: [
          'A megrendelési és kapcsolatfelvételi űrlapon megadott adatokat (név, e-mail, telefonszám, szállítási/számlázási cím) kizárólag a rendelések teljesítése, szállítása és az egyeztetés céljából kezeljük.',
          'Adataidat harmadik félnek marketingcélból nem adjuk át. Bármilyen kérdés vagy törlési igény esetén írj a zsofialaposa@gmail.com címre.',
          'A teljes részletes adatkezelési szabályzat az alábbi PDF dokumentumban érhető el.'
        ],
        link: { label: 'Adatkezelési tájékoztató (PDF)', href: '/winesofi_adatvedelmi.pdf' }
      },
      cookies: {
        title: 'Sütik & Analitika',
        paragraphs: [
          'A weboldal a kosár működéséhez és a 18+ korhatár ellenőrzéséhez szükséges technikai tárolást, valamint hozzájárulás esetén látogatottsági/marketing mérést (Google Analytics, Meta Pixel) használ.',
          'A hozzájárulásodat bármikor módosíthatod az alábbi gombbal.'
        ],
        cookieBtnLabel: 'Sütibeállítások megnyitása'
      }
    },
    en: {
      imprint: {
        title: 'Imprint & Winery Details',
        paragraphs: [
          'Brand: Wine&Sofi Boutique Winery — Zsófia Laposa',
          'Address: 8261 Badacsonytomaj, Római út 197/1., Hungary',
          'Phone: +36 20 505 1607',
          'Email: zsofialaposa@gmail.com (orders: winesofi@gmail.com)',
          'Hosting: Cloudflare Pages (Cloudflare, Inc.)'
        ],
        link: { label: 'Open in Google Maps', href: 'https://maps.app.goo.gl/gMEKvxuSApKKU5Bb7' }
      },
      shipping: {
        title: 'Shipping & Payment Terms',
        paragraphs: [
          'Personal pickup (Free): Available in Badacsony, Budapest, and Szeged by prior arrangement.',
          'Nationwide delivery (Hungary): Flat 1,990 HUF courier fee, free for orders over 35,000 HUF.',
          'Payment methods: Online card payment (Stripe / Apple Pay / Google Pay), bank transfer, or in-person settlement upon pickup.',
          'Gift wrapping: Complimentary luxury gift wrapping when ordering 3 or more bottles of wine.',
          'Age restriction: Wine purchases are strictly restricted to customers aged 18 and over.'
        ]
      },
      privacy: {
        title: 'Privacy Policy',
        paragraphs: [
          'Personal data submitted during orders or inquiries is used solely to fulfill your wine order and communicate regarding delivery or pickup.',
          'For data access or deletion requests, contact zsofialaposa@gmail.com.',
          'Read the full privacy document in the PDF below.'
        ],
        link: { label: 'Privacy Policy (PDF)', href: '/winesofi_privacy_policy.pdf' }
      },
      cookies: {
        title: 'Cookie Settings',
        paragraphs: [
          'We use essential storage for your shopping cart and age verification, plus optional analytics cookies (Google Analytics / Meta Pixel) if consented.',
          'You can update your preferences at any time below.'
        ],
        cookieBtnLabel: 'Manage Cookie Settings'
      }
    }
  },
  seo: {
    '/': {
      lang: 'hu',
      title: 'Wine&Sofi | Egyedi badacsonyi borok — Laposa Zsófi butikborászata',
      description: 'Természetközeli butikborászat Badacsonyban, a Balaton mellett. Limitált, számozott Furmint és Olaszrizling tételek, borkóstolók, képzések és szaktanácsadás.'
    },
    '/borok': {
      lang: 'hu',
      title: 'Wine&Sofi | Borbutik — Online borrendelés & Kóstolócsomag',
      description: 'Rendelj közvetlenül Laposa Zsófi badacsonyi butikborászatából: Fiora Furmint, Lunara és Lunessa Olaszrizling, 3 palackos kóstolócsomag ajándék díszdobozzal.'
    },
    '/kepzesek': {
      lang: 'hu',
      title: 'Wine&Sofi | Borászati képzések és kurzusok Badacsonyban',
      description: 'Egyedi borászati kurzusok 4–8 fős csoportoknak: szelíd metszés, borkészítés és professzionális borkóstolás Badacsonyban.'
    },
    '/szaktanacsadas': {
      lang: 'hu',
      title: 'Wine&Sofi | Borászati szaktanácsadás pincészeteknek',
      description: 'Személyre szabott borászati szaktanácsadás, technológiai tervezés, termékstruktúra és borászati arculattervezés.'
    },
    '/blog': {
      lang: 'hu',
      title: 'Wine&Sofi | Borászati blog és hírek Badacsonyból',
      description: 'Szőlészeti és borászati szakcikkek, szüreti tapasztalatok és gondolatok a Badacsony hegyről.'
    },
    '/kapcsolat': {
      lang: 'hu',
      title: 'Wine&Sofi | Kapcsolat és elérhetőségek',
      description: 'Lépj kapcsolatba Laposa Zsófi badacsonyi butikborászatával telefonon, WhatsAppon vagy űrlapon.'
    },
    '/rendeles-sikeres': {
      lang: 'hu',
      title: 'Wine&Sofi | Köszönjük a rendelést!',
      description: 'Rendelésedet sikeresen rögzítettük. Hamarosan felvesszük veled a kapcsolatot.'
    },
    '/en': {
      lang: 'en',
      title: 'Wine&Sofi | Artisanal Volcanic Wines from Badacsony',
      description: 'Boutique winery by Zsófia Laposa in Badacsony near Lake Balaton. Limited numbered Furmint and Welschriesling vintages, courses, and consultancy.'
    },
    '/en/wines': {
      lang: 'en',
      title: 'Wine&Sofi | Wine Boutique — Order Badacsony Wines Online',
      description: 'Order numbered volcanic wines direct from Zsófia Laposa’s boutique winery in Badacsony, with curated 3-bottle gift boxes.'
    },
    '/en/education': {
      lang: 'en',
      title: 'Wine&Sofi | Winemaking Courses & Tastings in Badacsony',
      description: 'Hands-on viticulture and winemaking courses for small groups of 4–8 guests in Badacsony.'
    },
    '/en/consultancy': {
      lang: 'en',
      title: 'Wine&Sofi | Winemaking Consultancy',
      description: 'Bespoke winemaking consultancy, technology planning, portfolio optimization, and winery branding.'
    },
    '/en/blog': {
      lang: 'en',
      title: 'Wine&Sofi | Vineyard Journal & Wine Blog',
      description: 'Stories, viticulture insights, and harvest updates from Badacsony, Lake Balaton.'
    },
    '/en/contact': {
      lang: 'en',
      title: 'Wine&Sofi | Contact & Winery Location',
      description: 'Reach out to Wine&Sofi Boutique Winery in Badacsonytomaj by phone, WhatsApp, or email.'
    },
    '/en/order-success': {
      lang: 'en',
      title: 'Wine&Sofi | Thank you for your order!',
      description: 'Your Wine&Sofi order has been confirmed.'
    }
  }
};
