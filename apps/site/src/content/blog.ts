/**
 * Blog articles for restaurant owners. Practical guidance only: no invented statistics, studies or testimonials.
 * Rendered by app/blog/page.tsx (index) and app/blog/[slug]/page.tsx (article, with Article JSON-LD).
 */
export type Block = { h2: string } | { p: string } | { ul: string[] } | { ol: string[] };

export interface Post {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  readMin: number;
  /** solution pages this article links to */
  related: string[];
  blocks: Block[];
}

export const AUTHOR = { name: "Dishcart team", url: "/contact" };

export const POSTS: Post[] = [
  {
    slug: "qr-code-menu-vs-nfc-menu",
    title: "QR Code Menu vs NFC Menu: Which Should Your Restaurant Use?",
    description: "How QR code menus and NFC menu cards differ for guests and staff, which phones support each, and why most restaurants are best served by a card with both.",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMin: 5,
    related: ["qr-code-menu", "nfc-menu"],
    blocks: [
      { p: "Both QR codes and NFC cards do the same job: they put your menu link on a guest's phone without a printed menu changing hands. The difference is in how the guest gets there, and that small difference matters on a busy evening." },
      { h2: "How a QR code menu works" },
      { p: "The guest opens the camera, points it at the code and taps the link that appears. It needs light, a steady hand and a camera app that reads QR codes, which nearly every recent smartphone has. Codes are cheap to print and every guest already knows them." },
      { h2: "How an NFC menu works" },
      { p: "An NFC card holds the same link in a tiny chip. The guest touches the card with the top or back of the phone and the phone offers to open the link. There is nothing to aim, and it works in dim lighting. iPhone XS and newer read these cards without an app; Android phones need NFC switched on, which many have by default." },
      { h2: "Comparing the two at the table" },
      {
        ul: [
          "Speed: NFC is one touch; QR needs the camera opened and the code framed.",
          "Familiarity: almost every guest knows QR codes; fewer know they can tap a card.",
          "Phone support: QR works on nearly every smartphone camera; NFC needs a phone with NFC switched on.",
          "Lighting: NFC does not care about light; a QR code in a dark corner can be hard to scan.",
          "Cost: QR is paper; NFC cards cost a little more per table but last for years.",
        ],
      },
      { h2: "The practical answer: put both on one card" },
      { p: "You do not have to choose. Print the table's QR code on the NFC card itself, add a short line such as “Tap your phone here or scan”, and every guest can open the menu the way that suits their phone." },
      { h2: "Things to check before printing" },
      {
        ol: [
          "Make each card table-specific, so orders arrive with the table number attached.",
          "Print a short table code under the QR code for guests whose camera struggles.",
          "Lock NFC cards after writing so nobody can overwrite them with another link.",
          "Use a link you control, so changing the menu never means rewriting cards.",
        ],
      },
      { p: "Dishcart cards follow all four: every table has its own link, a table code and a lockable NFC chip, and the link points to your restaurant rather than to a file that goes out of date." },
    ],
  },
  {
    slug: "set-up-digital-menu-for-restaurant",
    title: "How to Set Up a Digital Menu for Your Restaurant",
    description: "A practical checklist for moving your restaurant to a digital menu: organising categories, photos, prices and GST, table cards, staff screens and a test run.",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMin: 6,
    related: ["digital-menu", "restaurant-menu-management"],
    blocks: [
      { p: "Moving to a digital menu is mostly preparation. The software part takes minutes; deciding how your dishes are grouped, priced and photographed is where the time goes. This checklist follows the order that avoids redoing work." },
      { h2: "1. Decide your categories first" },
      { p: "Start from how guests read your menu, not how the kitchen is organised: starters, mains, breads, drinks and desserts. If a category only runs at certain hours, such as breakfast, note the times; a good digital menu hides it outside those hours." },
      { h2: "2. Write down every dish with its options" },
      { p: "For each dish note the name, a one-line description, the price, whether it is veg or non-veg, and any sizes (half and full) or add-ons (extra cheese, choice of bread). Grouping add-ons once and reusing them across dishes saves a lot of typing." },
      { h2: "3. Get prices and GST right" },
      { p: "Decide whether your printed prices include GST or have it added on the bill, and keep that consistent. Check which GST rate applies to your restaurant with your accountant before going live, because every bill will use it." },
      { h2: "4. Photograph your best dishes" },
      { p: "You do not need a photo of every dish on day one. Start with bestsellers and dishes you most want to sell. Shoot in daylight near a window, from slightly above, on a plain plate or table. A phone camera is enough." },
      { h2: "5. Tag the dishes you want to push" },
      { p: "Badges such as Bestseller or Chef's choice guide undecided guests. Use them sparingly, on a handful of dishes, so they keep their meaning." },
      { h2: "6. Prepare table cards" },
      { p: "Each table needs its own code so orders arrive with the table number. Print the QR sheet, add NFC cards if you use them, and place them where guests can reach them without moving plates." },
      { h2: "7. Set up staff screens" },
      { p: "Decide which device each station uses: a tablet or TV in the kitchen, phones for waiters, a computer at the counter. Give every staff member their own PIN so you can see who did what." },
      { h2: "8. Do a test service" },
      {
        ol: [
          "Seat a few staff at a table and order from their own phones.",
          "Check each dish reaches the right kitchen screen.",
          "Mark a dish out of stock and confirm it disappears from the menu.",
          "Run a payment and send the bill, then close the table.",
        ],
      },
      { p: "Fix anything that felt slow or confusing before the first real guests arrive. After launch, update the menu as you go: that is the whole point of having it digital." },
    ],
  },
  {
    slug: "menu-tags-that-sell",
    title: "Menu Badges That Sell: Bestseller & Chef's Choice Done Right",
    description: "How to use menu badges like Bestseller, Chef's choice and New launch to guide guests toward the right dishes without cluttering your digital menu.",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMin: 4,
    related: ["restaurant-menu-management", "digital-menu"],
    blocks: [
      { p: "Guests scanning a long menu look for shortcuts. A small badge next to a dish, such as Bestseller or Chef's choice, is one of the strongest shortcuts you can give them. Used well, badges point guests at dishes they will enjoy and that work for your kitchen and margins." },
      { h2: "Pick tags with a clear meaning" },
      {
        ul: [
          "Bestseller: dishes that genuinely sell most. Guests trust popularity.",
          "Chef's choice: what the kitchen is proud of; good for signature dishes.",
          "New launch: recent additions you want guests to try.",
          "Must try and Recommended: a personal nudge for undecided guests.",
          "Spicy, Healthy and Jain friendly: practical information that saves guests asking.",
          "Limited time: seasonal dishes, so guests do not miss them.",
        ],
      },
      { h2: "Less is more" },
      { p: "If half the menu carries a badge, none of them stand out. A useful rule is no more than one or two promotional tags per category, plus practical tags (spicy, Jain) wherever they apply." },
      { h2: "Point tags at dishes that work for you" },
      { p: "Look at which dishes give you a healthy margin and are quick for the kitchen during a rush. Those are good candidates for Chef's choice or Must try. Avoid tagging dishes that are slow to prepare at peak hours." },
      { h2: "Keep them honest and current" },
      { p: "A Bestseller badge on a dish nobody orders erodes trust in all your badges. Review tags every month or two: retire New launch after a few weeks, and move Bestseller to whatever is actually selling." },
      { h2: "Pair tags with good photos" },
      { p: "A tag draws the eye; a photo closes the decision. The dishes you tag are the first ones that deserve a good photo, and for a few signature dishes, a 3D view." },
    ],
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
