/**
 * Solution (keyword) pages. Each targets one search intent with its own content: no page repeats another's
 * text, and every claim matches what the product does today. Rendered by app/[landing]/page.tsx.
 */
export interface LandingSection {
  h2: string;
  paras: string[];
  bullets?: string[];
}

export interface Landing {
  slug: string;
  /** short name in menus and footers */
  navLabel: string;
  /** <title> (the layout adds " | Dishcart") */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  faq: { q: string; a: string }[];
  /** other solution pages to link to (internal linking) */
  related: string[];
  updated: string;
}

export const LANDINGS: Landing[] = [
  {
    slug: "digital-menu",
    navLabel: "Digital menu for restaurants",
    title: "Digital Menu for Restaurants: Order & Pay",
    description:
      "A digital menu for restaurants that guests open by tap or scan, order from and pay by UPI. Live prices, photos, stock and 4 languages from one dashboard.",
    eyebrow: "Digital menu",
    h1: "A digital menu for restaurants that guests can order from",
    intro:
      "A digital menu replaces the printed card with a page that opens on the guest's own phone. With Dishcart it is more than a picture of your menu: guests order, track their food and pay from the same page, and every change you make shows up instantly.",
    sections: [
      {
        h2: "What a digital restaurant menu does better than paper",
        paras: [
          "A printed menu is out of date the day a price changes or a dish runs out. A digital menu is a live page: change a price at 6 pm and the next guest sees it at 6 pm.",
        ],
        bullets: [
          "Prices, dishes and photos change in seconds, with no reprinting.",
          "Sold-out dishes disappear from every guest's menu the moment the kitchen marks them out of stock.",
          "Breakfast, lunch and bar categories can show only during their hours.",
          "Guests read the menu in English, Hindi, Odia or Telugu with one tap.",
        ],
      },
      {
        h2: "Viewing is not enough: let guests order",
        paras: [
          "Many digital menus are just a PDF behind a QR code. Dishcart's menu is the order pad itself. Guests pick sizes and add-ons, and their order goes straight to the right kitchen screen as a KOT, so nobody re-types it.",
          "Friends at the same table share one cart, and each guest can follow their order from the kitchen to the table on their phone.",
        ],
      },
      {
        h2: "How guests open it: tap, scan or type",
        paras: [
          "Every table gets its own link. Guests open it by tapping an NFC card, scanning the QR code printed on the same card, or typing a short table code if their camera will not cooperate. No app to download, no sign-up.",
        ],
      },
      {
        h2: "Payment and the bill, built in",
        paras: [
          "Guests can pay by UPI before the food is cooked or at the end of the meal, and the money settles to the restaurant's own Razorpay account. The GST invoice is sent on WhatsApp or SMS, and the counter can split any bill equally, by guest or by item.",
        ],
      },
    ],
    faq: [
      {
        q: "Do guests need an app to use the digital menu?",
        a: "No. The menu opens in the phone's normal browser from a tap, a scan or a short link.",
      },
      {
        q: "Can I keep my printed menu as well?",
        a: "Yes. Many restaurants keep a few printed menus for guests who prefer paper; the digital menu and the printed one simply show the same dishes.",
      },
      {
        q: "How long does it take to put my menu online?",
        a: "Categories, dishes, prices and photos are added from the dashboard. A typical menu takes an afternoon; during a demo we set up a sample with you.",
      },
    ],
    related: ["qr-code-menu", "nfc-menu", "restaurant-menu-management"],
    updated: "2026-12-01",
  },
  {
    slug: "qr-code-menu",
    navLabel: "QR code menu",
    title: "QR Code Menu for Restaurants with Ordering",
    description:
      "QR code menu for restaurants: a unique QR per table, ordering straight to the kitchen, a table-code fallback and printable QR sheets. No app for guests.",
    eyebrow: "QR code menu",
    h1: "A QR code menu where every table has its own code",
    intro:
      "A QR code on the table is the quickest way to put your menu on a guest's phone. Dishcart gives every table its own code, so an order arrives at the kitchen already knowing where it came from.",
    sections: [
      {
        h2: "One QR code per table, not one for the whole restaurant",
        paras: [
          "A single QR code for the restaurant can only show a menu. A table-specific code lets the guest order: the kitchen ticket shows the table number, the waiter knows where to take the food, and the bill collects everything ordered at that table.",
        ],
      },
      {
        h2: "Print the codes in one click",
        paras: [
          "The dashboard produces a printable A4 sheet with every table's QR code, its label and its table code. Print it, cut the cards and place one on each table. Walk-in parcel counters get their own code too.",
        ],
        bullets: [
          "Each card shows the table name and a short table code for guests whose camera will not scan.",
          "If a card is lost or misused, issue a new code for that table and the old one stops working.",
          "The same link can be written onto an NFC card for tap-to-open.",
        ],
      },
      {
        h2: "Safe for shared tables",
        paras: [
          "The first guest to scan opens the table. A second phone joins with a 4-digit code shown on the first guest's screen, so someone outside the restaurant cannot place orders on your table from a photo of the QR code. Restaurants that want extra control can have a waiter confirm each table's first order.",
        ],
      },
      {
        h2: "From scan to kitchen screen",
        paras: [
          "Once the guest places the order it lands on the right station's screen (tandoor, kitchen or bar) with a chime. The guest sees each dish move from cooking to ready to served.",
        ],
      },
    ],
    faq: [
      {
        q: "Does every phone camera read a QR code menu?",
        a: "Almost all smartphones from the last several years scan QR codes from the camera app. For the rest, the table code printed on the card opens the same menu.",
      },
      {
        q: "What happens if someone photographs the QR code and orders from home?",
        a: "A second phone needs the table's 4-digit join code from a guest already seated there, and you can require a waiter to confirm the first order of each table.",
      },
      {
        q: "Can I change the QR code for one table?",
        a: "Yes. Issue a new code from the dashboard; the old one stops working immediately and you reprint just that card.",
      },
    ],
    related: ["nfc-menu", "digital-menu", "restaurant-menu-management"],
    updated: "2026-12-01",
  },
  {
    slug: "nfc-menu",
    navLabel: "NFC menu cards",
    title: "NFC Menu for Restaurants: Tap to Order",
    description:
      "NFC menu cards for restaurants: guests tap their phone on the table card and the menu opens, no app needed. Lockable cards with a QR backup on each.",
    eyebrow: "NFC menu",
    h1: "NFC menu cards: tap the table, the menu opens",
    intro:
      "An NFC card holds the same table link as a QR code, but guests do not need to open the camera or frame anything. They touch the card with their phone and the menu appears.",
    sections: [
      {
        h2: "How an NFC table card works",
        paras: [
          "NFC is the short-range radio phones already use for contactless payments. A small sticker or card on the table stores a web link. When a phone touches it, the phone offers to open that link in the browser.",
          "iPhone XS and newer read NFC tags without an app, and most Android phones with NFC switched on do the same. For older phones, the QR code printed on the same card opens the identical menu.",
        ],
      },
      {
        h2: "Write your own cards from the dashboard",
        paras: [
          "You do not need special equipment. Open the Dishcart dashboard in Chrome on an Android phone, press the NFC button next to a table and hold a blank card to the back of the phone. On other phones, the free NFC Tools app writes the same link.",
        ],
        bullets: [
          "Lock a card after writing so nobody can overwrite it with a different link.",
          "Use the same card format for the parcel counter.",
          "Cards hold your own short link, so you never rewrite them when your menu changes.",
        ],
      },
      {
        h2: "A second card for Google reviews",
        paras: [
          "The same idea works at the end of the meal. A review card on the bill folder or the counter sends guests straight to your Google review page with one tap, which makes asking for a review much easier.",
        ],
      },
      {
        h2: "NFC or QR? Use both",
        paras: [
          "NFC is faster for guests who know it; QR is familiar to everyone. Printing the QR code on the NFC card covers every phone at every table.",
        ],
      },
    ],
    faq: [
      {
        q: "Which phones can open an NFC menu?",
        a: "iPhone XS and newer, and most Android phones with NFC turned on. The QR code on the same card covers every other phone.",
      },
      {
        q: "Do NFC cards need batteries or charging?",
        a: "No. NFC tags are powered by the phone that touches them and last for years.",
      },
      {
        q: "Can someone reprogram my NFC table card?",
        a: "Only if it is left unlocked. Dishcart can lock a card right after writing it, so its link cannot be changed.",
      },
    ],
    related: ["qr-code-menu", "digital-menu", "3d-digital-menu"],
    updated: "2026-12-01",
  },
  {
    slug: "restaurant-menu-management",
    navLabel: "Menu management software",
    title: "Restaurant Menu Management Software",
    description:
      "Restaurant menu management software: time-based categories, sizes and add-ons, smart tags, live stock, GST and 4 languages, with a price-change audit log.",
    eyebrow: "Menu management",
    h1: "Restaurant menu management software that keeps every screen in sync",
    intro:
      "Your menu lives in one place in Dishcart. Change it once and the guest menu, the kitchen screens, the waiter phones and the bill all use the new version at the same moment.",
    sections: [
      {
        h2: "Build the menu the way your kitchen works",
        paras: ["Dishes sit in categories, and each dish is routed to the kitchen station that cooks it, so tandoor items reach the tandoor screen and drinks reach the bar."],
        bullets: [
          "Sizes such as half and full, each with its own price.",
          "Add-on groups (extra toppings, choice of bread) with minimum and maximum choices.",
          "Category time windows, for example breakfast only from 7 to 11.",
          "Veg, non-veg, egg and vegan marks, spice level and preparation time.",
          "Dish names and descriptions in Hindi, Odia and Telugu alongside English.",
        ],
      },
      {
        h2: "Smart tags that steer orders",
        paras: [
          "Tag dishes as Bestseller, Chef's choice, Must try, Top rated, New launch, Spicy, Recommended, Healthy, Jain friendly or Limited time. The tags appear as badges on the guest menu, and they are the simplest way to point guests at the dishes you most want to sell.",
        ],
      },
      {
        h2: "Stock changes in real time",
        paras: [
          "When the kitchen runs out of something, a cook marks it out of stock and it disappears from every guest's menu at once. If a dish runs out after it was ordered, the guest is asked to pick a replacement, which lands on the same kitchen ticket.",
        ],
      },
      {
        h2: "Prices, GST and a record of every change",
        paras: [
          "Set prices tax-inclusive or tax-exclusive, attach the right GST rates to each dish and let the bill calculate the rest. Every price change, void, discount and stock change is written to an audit log with who made it and when.",
        ],
      },
    ],
    faq: [
      {
        q: "Can different staff manage the menu?",
        a: "Owners and managers edit the menu; cooks can only mark dishes in or out of stock from the kitchen screen.",
      },
      {
        q: "Does the menu work for parcel orders too?",
        a: "Yes. A parcel counter has its own code: walk-in customers order from their phone and collect with a token.",
      },
      {
        q: "Can I add photos to every dish?",
        a: "Yes. Upload a photo from your phone and it is resized automatically so menus stay fast on mobile data.",
      },
    ],
    related: ["digital-menu", "3d-digital-menu", "qr-code-menu"],
    updated: "2026-12-01",
  },
  {
    slug: "3d-digital-menu",
    navLabel: "3D & AR digital menu",
    title: "3D Digital Menu for Restaurants with AR",
    description:
      "A 3D digital menu for restaurants: guests spin a dish in 3D or place it on their table in AR from the browser. Works on Android and iPhone, no app needed.",
    eyebrow: "3D & AR menu",
    h1: "A 3D digital menu: let guests see the dish before they order",
    intro:
      "Photos show a dish from one angle. A 3D model lets guests turn it around, zoom in and, on supported phones, place it on their own table at its real size before ordering.",
    sections: [
      {
        h2: "How the 3D and AR view works",
        paras: [
          "Any dish on your Dishcart menu can carry a 3D model in the standard .glb format. Guests tap “View in 3D / AR” in the dish details and the model loads right there in the browser.",
          "On Android phones that support ARCore and on iPhones, a button places the dish in the room through the camera. Everyone else can still spin and zoom the 3D model.",
        ],
      },
      {
        h2: "Where 3D is worth it",
        paras: ["Not every dish needs a 3D model. It pays off where the look sells the dish or where size matters to the order."],
        bullets: [
          "Signature dishes and platters that look impressive from every side.",
          "Desserts, cakes and drinks where presentation is the selling point.",
          "Sharing platters where guests want to judge the portion size.",
        ],
      },
      {
        h2: "Getting 3D models of your dishes",
        paras: [
          "3D models are made by photographing a dish from many angles (photogrammetry) or by a 3D artist. Ask for a phone-friendly .glb file of 1 to 5 MB; Dishcart accepts files up to 15 MB and checks each upload is a real 3D model.",
        ],
      },
      {
        h2: "It never slows the menu down",
        paras: [
          "The 3D viewer only loads when a guest asks for it. Guests who just want to order get the normal fast menu, and the dish photo stays as the default.",
        ],
      },
    ],
    faq: [
      {
        q: "Do guests need an app to see dishes in AR?",
        a: "No. The 3D view and AR placement run from the phone's browser.",
      },
      {
        q: "Which file format do I need for a 3D dish?",
        a: "A .glb file (binary glTF 2.0). Ideally 1 to 5 MB so it loads quickly on mobile data.",
      },
      {
        q: "Will iPhones show the AR view?",
        a: "Yes. iPhones open the dish in AR Quick Look; the model is converted automatically, so you upload one .glb file for both platforms.",
      },
    ],
    related: ["digital-menu", "restaurant-menu-management", "nfc-menu"],
    updated: "2026-12-01",
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((p) => p.slug === slug);
