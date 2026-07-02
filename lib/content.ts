/**
 * All Firefly Restaurant content, transcribed from the live site
 * (fireflysf.com). Single source of truth for every section so the copy
 * stays accurate and easy to update.
 */

export const site = {
  name: "Firefly",
  fullName: "Firefly Restaurant",
  neighborhood: "Noe Valley",
  city: "San Francisco",
  phone: "(415) 821-7652",
  phoneHref: "tel:+14158217652",
  email: "info@fireflysf.com",
  address: {
    line1: "4288 24th Street",
    line2: "in Noe Valley",
    line3: "San Francisco, CA 94114",
  },
  hours: "Tuesday – Saturday · 5:30 to 8:30pm",
  reservationsUrl: "https://www.fireflysf.com/reservations",
  instagram: "https://www.instagram.com/fireflyrestaurant",
  facebook: "https://www.facebook.com/FireflyRestaurantSF",
  announcement:
    "We donate 10% of Wednesday sales to the Palestine Children's Relief Fund. Come eat something yummy and do something good ♥",
} as const;

export const nav = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Beverages", href: "#beverages" },
  { label: "Dessert", href: "#dessert" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
  { label: "Gift Cards", href: "#gift" },
] as const;

export type MenuItem = { name: string; price: string };
export type MenuSection = { title: string; items: MenuItem[] };

export const menu: MenuSection[] = [
  {
    title: "To Start",
    items: [
      { name: "Cheesy buns with charmoula and apricot chutney", price: "12" },
      { name: "Firefly seed loaf with green garlic & English pea spread", price: "12" },
      { name: "Japanese sweet potato tostones with citrus–ginger glaze and scallions", price: "13" },
      { name: "Baby broccoli with bagna cauda and parmesan", price: "15" },
    ],
  },
  {
    title: "Soups & Salads",
    items: [
      { name: "Aromatic early girl tomato soup with lemongrass, galangal, coconut milk and fried shallots", price: "16" },
      { name: "Baby lettuces with cherries, toasted almonds, blue cheese, pickled shallots and white balsamic vinaigrette", price: "17" },
      { name: "Asparagus with housemade ricotta, orange–olive salsa, calabrian chile citronette and toasted cracker crumbs", price: "19" },
      { name: "Little gem lettuces with carrot–ginger dressing, snap peas, cucumber, avocado and spicy ricey crispies", price: "17" },
      { name: "Gulf shrimp and cheddar grits cake with shishito peppers, bacon and scallions", price: "21" },
      { name: "Griddled daikon radish cakes with mushroom and scallion stir–fry", price: "17" },
    ],
  },
  {
    title: "Mains",
    items: [
      { name: "Fried heritage chicken with mashed potatoes & gravy, horseradish slaw and a damn fine buttermilk biscuit (or just as fine GF cornbread for the intolerant)", price: "33" },
      { name: "Red chile braised pork with hominy, collard greens, garnet yams and pear–jicama pico de gallo", price: "34" },
      { name: "Okra and kale gumbo z'herbes with crispy mushrooms, sweet potato–poblano fritters and remoulade blanc", price: "32" },
      { name: "Moqueca Baiana of rockfish, shrimp and scallops with watercress–watermelon radish salad and jasmine rice", price: "36" },
      { name: "Crêpes Florentine with Tuscan butter bean stew, roasted carrots, artichokes and parsley–caper salsa verde", price: "32" },
      { name: "Furikake crusted ocean trout with cool tahini–miso glass noodle salad, seared bok choy and chili crisp", price: "37" },
      { name: "Baked mac 'n cheese with cheddar, gruyere and parmesan bread crumbs", price: "15" },
    ],
  },
];

export const menuNotes = [
  "Ask your server about which dishes can be vegan (more than you think) and/or gluten free (pretty much everything). You might be surprised — chef works some witchy magic.",
  "We are happy to accommodate other dietary restrictions with advance notice.",
  "7% will be added to each check in support of SF employer mandates.",
];

export type Wine = {
  year: string;
  producer: string;
  cuvee?: string;
  grape: string;
  region: string;
  price: string;
};

export const wines: { title: string; items: Wine[] }[] = [
  {
    title: "Sparkling",
    items: [
      { year: "NV", producer: "Sorelle Bronca", cuvee: "Extra Dry", grape: "Prosecco Superiore", region: "Valdobbiadene, Italy", price: "16/64" },
      { year: "NV", producer: "Sanger", cuvee: "360 Voyage", grape: "Pinot Noir / Chardonnay / Pinot Meunier", region: "Champagne, France", price: "120" },
      { year: "NV", producer: "Hubert Meyer", cuvee: "Crémant d'Alsace", grape: "Pinot Blanc", region: "Alsace, France", price: "65" },
      { year: "'18", producer: "Two Birds", grape: "Chardonnay / Pinot Noir / Pinot Meunier", region: "Rogue Valley, Oregon", price: "17/68" },
      { year: "NV", producer: "Mercat", cuvee: "Brut Rosé Cava", grape: "Macabeu / Xarel·lo", region: "Barcelona, Spain", price: "15/60" },
      { year: "NV", producer: "Colin", cuvee: "Premier Cru Castille Rosé", grape: "Chardonnay / Pinot Noir", region: "Champagne, France", price: "130" },
      { year: "'17", producer: "Gaston Doriéans", cuvee: "Brut Zero", grape: "Chenin Blanc", region: "Vouvray, France", price: "115" },
      { year: "NV", producer: "Pseudónimo", cuvee: "Pet Nat", grape: "Loureiro / Trajadura", region: "Vinho Verde, Portugal", price: "52" },
      { year: "NV", producer: "Far West Cider Co.", cuvee: "Sharing is Caring", grape: "Apple Cider", region: "Richmond, CA", price: "38" },
      { year: "'22", producer: "Glinavos", cuvee: "Paleokerisio", grape: "Debina / Vlahiko", region: "Ioannina, Greece", price: "14/56 (500ml)" },
      { year: "'21", producer: "Lusu Cellars", cuvee: "Mason Jars and Fireflies", grape: "Zinfandel", region: "El Dorado, CA", price: "70" },
      { year: "'20", producer: "Alberici", cuvee: "Casalone", grape: "Lambrusco Salamino", region: "Reggio Emilia, Italy", price: "55" },
      { year: "NV", producer: "Château de Minière", grape: "Cabernet Franc", region: "Loire Valley, France", price: "18/72" },
    ],
  },
  {
    title: "Whites",
    items: [
      { year: "'24", producer: "Bidaia", cuvee: "Txakolina", grape: "Hondarrabi Zuri", region: "Basque, Spain", price: "16/64" },
      { year: "'23", producer: "Mary Taylor", cuvee: "Muscadet Sèvre et Maine", grape: "Melon de Bourgogne", region: "Loire Valley, France", price: "52" },
      { year: "'24", producer: "Puccioni", cuvee: "Proctor Ranch", grape: "Sauvignon Blanc", region: "Sonoma, CA", price: "17/68" },
      { year: "'23", producer: "Domaine Serge Laporte", cuvee: "Millésia", grape: "Sauvignon Blanc", region: "Sancerre, Loire, France", price: "82" },
      { year: "'23", producer: "Edaphos", cuvee: "Prie Vineyard", grape: "Picpoul", region: "Lodi, CA", price: "85" },
      { year: "'24", producer: "Coquerel", grape: "Verdelho", region: "Napa Valley, CA", price: "60" },
      { year: "'23", producer: "Domaine Jean-Claude Martin", grape: "Chardonnay", region: "Chablis, France", price: "80" },
      { year: "'22", producer: "Cenatiempo", cuvee: "Lefkòs", grape: "Biancolella / Forastera", region: "Campania, Italy", price: "100" },
      { year: "'23", producer: "Ernest Vineyards", grape: "Chardonnay", region: "Sonoma Coast, CA", price: "80" },
      { year: "'24", producer: "Centopassi", cuvee: "Giato", grape: "Grillo / Catarratto", region: "Sicily, Italy", price: "15/60" },
      { year: "'22", producer: "Arbe Garbe", cuvee: "Catie's Corner Vineyard", grape: "Malvasia Bianca", region: "Sonoma County, CA", price: "65" },
      { year: "'24", producer: "Leduc-Frouin", cuvee: "La Seigneurie", grape: "Chenin Blanc", region: "Anjou, France", price: "16/64" },
    ],
  },
];

export const desserts: MenuItem[] = [
  { name: "Pistachio–olive oil cake with rosey mascarpone and cardamom raspberries", price: "12" },
  { name: "Sticky banana cake with rum butterscotch sauce and coconut–ginger ice cream (cashew alert!)", price: "15" },
  { name: "Honey–chamomile pot de crème with apricots, amaretto chantilly and oat crumble", price: "14" },
  { name: "Brownie sundae with frozen vanilla custard, salted caramel sauce and corn flake crunchies", price: "15" },
];

export const dessertSippers: MenuItem[] = [
  { name: "La Caudrina \"La Selvatica\" Asti, Italy", price: "10" },
  { name: "'18 Uroulat, Petit Manseng, Jurançon, France", price: "12" },
  { name: "Quinta de la Rosa, Tawny Porto, Portugal", price: "9" },
  { name: "Quinta de la Rosa, 10 Year Tawny Porto, Portugal", price: "12" },
  { name: "Fernando de Castilla, Fino Sherry, Jerez, Spain", price: "8" },
  { name: "Fernando de Castilla, Amontillado, Jerez, Spain", price: "8" },
];

export const hotDrinks = {
  coffee: { label: "Fancy Local Coffee", price: "4", note: "Regular / Decaf" },
  tea: { label: "Freshly brewed pot o' tea", price: "4", note: "Sencha green · Oolong black · Peppermint · Chamomile" },
};

export const faqs = [
  {
    q: "How do I make a reservation?",
    a: "Book online any time at fireflysf.com/reservations, or give us a call after 3pm Tuesday–Saturday. We'll happily seat you indoors or outdoors in our little heated parquelette.",
  },
  {
    q: "What's the largest party you can seat?",
    a: "We do not accept groups larger than 6 people. For anything bigger, give us a call and we'll see what magic we can work.",
  },
  {
    q: "When are you open?",
    a: "Dinner is served Tuesday through Saturday, 5:30 to 8:30pm. We're closed Sunday and Monday.",
  },
  {
    q: "Can you handle vegan, gluten-free or other dietary needs?",
    a: "Yes — more than you'd think. Much of the menu can be made vegan and nearly all of it gluten free. Chef works some witchy magic; other restrictions are welcome with advance notice.",
  },
  {
    q: "Is there a service charge?",
    a: "A 7% surcharge is added to each check in support of San Francisco employer mandates.",
  },
  {
    q: "Do you sell gift cards?",
    a: "We do — digital gift cards can be purchased and balance-checked online. If you hold a card purchased before October 1st, 2020, see the Gift Cards section below.",
  },
] as const;

export const heritage = {
  eyebrow: "A little history",
  title: "Blurry photos, long hair, two tattoos.",
  lead: "I love making latkes.",
  quote:
    "They're a tradition close to my heart, and the joy they bring is undeniable. It's something I've been doing for a long time, so that's what I'm going to do today.",
  quote2:
    "Here are some blurry photos of me making latkes in my culinary school dorm @johnsonandwales in 2009 — when I still had long hair and only two tattoos.",
  hashtag: "#yummy",
  handle: "@johnsonandwales · 2009",
  caption: "Making latkes in the culinary-school dorm",
} as const;

export const gift = {
  intro: "Give the gift of dinner that glows.",
  body: "Digital gift cards are available to purchase or reload any time, and you can check the balance on an existing card online in seconds.",
  legacyTitle: "Gift card purchased before October 1st, 2020?",
  legacyBody:
    "Due to a COVID-related system change, older gift card numbers need to be \"translated\" to work with our current ordering system. Enter your card number online to receive a new one that *will* work for your dinner payment — and if you hit any trouble at all, call us at (415) 821-7652 and we'll sort it out.",
  thanks: "Thank you for the support. We cannot tell you how much it means to us.",
} as const;
