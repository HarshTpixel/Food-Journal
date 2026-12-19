export interface Restaurant {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  city: string;
  rating: string;
  priceAvg: string;
  summary: string;
  image: string;
  alt: string;
  chef: string;
  hours: string;
  dressCode: string;
  neighborhood: string;
  editorialNote: string;
  tastingHighlights: string[];
  pairingNote: string;
}

export interface CuisineGuide {
  id: string;
  name: string;
  tableCount: string;
  description: string;
  image: string;
  alt: string;
  regions: string[];
  signatureDishes: { name: string; origin: string; note: string }[];
  editorsPick: string;
  editorsCity: string;
}

export interface ExperienceMood {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
  minHeightClass: string;
  gradientClass: string;
  curatedSpots: { name: string; city: string; vibe: string }[];
}

export interface JournalArticle {
  id: string;
  kicker: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
  featured?: boolean;
  pullQuote: string;
  paragraphs: string[];
}

export interface Recipe {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  servingsBase: number;
  summary: string;
  image: string;
  alt: string;
  chefNote: string;
  ingredients: { amount: number | null; unit: string; item: string }[];
  steps: string[];
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  initials: string;
  role: string;
  avatarBg: string;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBncttKyBR91PC0PLrW6eJg6IG7v6aXyya_0WmZiPzDY2KWQozmzJ5iarjUTzZSLQgtPbDAhOhZZoh4ARxdLkKSO_4nb7wnWCzhKk_4IukQO7TDpYrBsyPIqsmwzEE99jQGiEaWSSK9aKtPmHMgoRXzqYT3zJ0Ln00h4fjR28iW9Goi3PVjlDnO60bzNqhwBVbHofJoDO5_YfaNx_4hnxVtMs3FwTy_NluMcuACsDDPtonYu5fTt-Y8bp7vpH9u';

export const EDITORIAL_INTRO_MAIN_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrB40LjtASFtqPsiwSTbHYxdUFlnAEX4C06j2gEbDNMbAirnuAf26Pw0rnbK75pVsn89vqOIfvlPsOqFxlbfbs_TjEGZpBW6uNigEnHAp0nNbppmyqVsxvIos4kYzrPVEXNg4ryMWoPrHgvQZ7q73dg5PHDJ_CaMR08IaVMWIpIa95p0fadY8L-uM77rvG9r9Kl0vYDwYA0dbPzQymwrvhm1uGyaPrk6g6MpxFkll6CDr0arXsJuv5wXogOKHa8cxw';

export const EDITORIAL_INTRO_ACCENT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBsHeHsRoRobnyPAu5W_RGl2GEOz9ledLoi9-zaWzkU3JYSGK-qkp-1PzNcrkK45MnhAscTnvcYy-i_X4bW_KlCdBgf14CoPgujuNu_nbUqefqw7d5ByLjJeo7g_9cY5GqrbCUvvg4DMUAHVXXkap30iT-gFyM6apNuHREFSBeUZKacX3nOa-dnX3SmFF4dwm0VjWD6ayCxKrDrLOpLtT2LRzhTcZY9OseavnmevBLa2E1NpUnrgGZApbn48WxVngCa';

export const CHEF_SPOTLIGHT = {
  name: 'Chef Vikramaditya Nair',
  role: 'Chef-Patron · Saffron & Ember, New Delhi',
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfZWGUvccRh_p-JNjifItr86qV2evIQmlJzGFMbNZThvnWfMHzQUqn2oPZ-T06WEyy9NiDEAHSUhOFMsfjBZDPr5qSqAQMnfGziMQks1rBVGDrLVcRd1qxmLmSIxulM4hdomPysIaCvmYxyG7gRTK8Hy9QRGeyXB0zbCKHdCobs74Z-fYIVGOkS4S32hg-Dg8oAgdvgSIzxbGbmjqst0f55HUU0nEv_32jAWg_WxbfwuCix_SHD-5l',
  alt: 'Chef Vikramaditya Nair in his New Delhi kitchen',
  bio: 'Trained along the spice coast of Kerala before spending a decade in Michelin-starred kitchens across Copenhagen and Kyoto, Chef Nair returned home to build a tasting room rooted in Indian fermentation, wild coastal botanicals, and live-fire cooking.',
  quote:
    'Technique should never announce itself. If a guest remembers the warmth of roasted coconut and sea breeze over the plating, we have done our job.',
  signatureDish: 'Smoked Malabar Scallop with Kokum & Fermented Black Garlic',
  interview: {
    id: 'chef-vikramaditya-nair',
    kicker: 'Behind the Apron · Profile',
    title: 'Chef Vikramaditya Nair: Smoke, Sea Breeze, and Patience',
    excerpt:
      'From the backwaters of Kerala to Copenhagen and Kyoto, and finally back to a wood-fired hearth in New Delhi.',
    author: 'Elena Vance-Moretti',
    date: 'Dec 10, 2026',
    readTime: '9 Min Read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfZWGUvccRh_p-JNjifItr86qV2evIQmlJzGFMbNZThvnWfMHzQUqn2oPZ-T06WEyy9NiDEAHSUhOFMsfjBZDPr5qSqAQMnfGziMQks1rBVGDrLVcRd1qxmLmSIxulM4hdomPysIaCvmYxyG7gRTK8Hy9QRGeyXB0zbCKHdCobs74Z-fYIVGOkS4S32hg-Dg8oAgdvgSIzxbGbmjqst0f55HUU0nEv_32jAWg_WxbfwuCix_SHD-5l',
    alt: 'Chef Vikramaditya Nair in his New Delhi kitchen',
    pullQuote:
      'Every spice has a quiet hour. If you rush the fire, you only hear the heat—never the memory underneath.',
    paragraphs: [
      'Two hours before dinner service at Saffron & Ember, the dining room smells faintly of charred tamarind wood and toasted black pepper. Chef Vikramaditya Nair stands beside the hearth with a brass spoon, tasting a reduction that began simmering at dawn.',
      'For ten years across northern Europe and Japan, Nair absorbed discipline around fermentation, seasonal sourcing, and silence at the pass. Yet it was a handwritten recipe ledger from his grandmother in Kochi that finally brought him home to New Delhi.',
      'His current twelve-course menu reads like a coastal atlas: smoked Malabar scallop glazed with fermented black garlic and kokum, charcoal-roasted jackfruit lacquered in palm jaggery, and heirloom millet flatbreads blistered on clay.',
      'Rather than reinventing Indian hospitality, Nair strips away ornament so that fire, acidity, and aroma carry every course. The result is a room that feels both deeply grounded and remarkably contemporary.',
    ],
  } as JournalArticle,
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'latelier-lumiere',
    name: "L'Atelier Lumière",
    category: 'Luxury Fine Dining',
    cuisine: 'French Gastronomy',
    city: 'Paris, France',
    rating: '4.9',
    priceAvg: '€240 avg.',
    summary:
      'Seven-course seasonal tasting menu celebrating coastal shellfish and aged Burgundy vintages.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMFFO7lYjUW7yywjmBzgItw_ahrSe5-grndTvIH7zjpQOGwQH67BHV_fcaIPL2ZhsF_-YhPXnujauG_bvaRoDJ_Np7AVha4RLP6jG56hJ_VLl-h855MP8oeWnzDsrjWURUDWGp3CRztIPAusZPzBZ-32AyQ6hgAe_C7-Xdko2XXHU7yg4H9aF10UIblx75UfdBORQ0Oj3flsvbL8UXpIqGdbXEXqPWrCW4A8lhUMg2Nc4WJWSOR1V7a3fk',
    alt: "L'Atelier Lumière seared sea scallop with saffron emulsion",
    chef: 'Jean-Luc Moreau',
    hours: 'Tue – Sat · 19:00 – 23:00',
    dressCode: 'Smart Evening',
    neighborhood: '8th Arrondissement',
    editorialNote:
      'Tucked behind a quiet limestone courtyard near Parc Monceau, L’Atelier Lumière balances classical French sauce work with crystalline modern restraint. Service unfolds like a chamber concert—unhurried, warm, and deeply attentive.',
    tastingHighlights: [
      'Hand-dived Brittany scallop with saffron emulsion and sea fennel',
      'Line-caught turbot poached in smoked butter and champagne velouté',
      'Aged Comté soufflé with wild Jura morels',
      'Roasted pear tartlet with buckwheat ice cream and cognac caramel',
    ],
    pairingNote: 'Curated cellar of 640 labels, anchored by small-grower white Burgundies and vintage grower Champagne.',
  },
  {
    id: 'saffron-and-ember',
    name: 'Saffron & Ember',
    category: 'Contemporary Indian',
    cuisine: 'Modern Indian',
    city: 'New Delhi, India',
    rating: '4.8',
    priceAvg: '₹4,500 avg.',
    summary:
      'Regional heirloom grains, wood-fired tandoor cuts, and botanical spice reductions.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD0rvwgEWRhQIZjVspJ2mQrKwKh9IFR15SQyiH4XwufmRRIMVOPVHJ6PU02hdorMGJCxg5uTaukR35aueERot4ovDs69irWjcWSc4qyy99YFA5vcb9r1af49fbwecMOSZtRR8JoWY09YUfsM00hpe8_nG6RL-LCQtrFWQLNPZtOdfrkCh2e9K9PbHoGHubHitG5cTqNN8qg_1O_8-XY2fAGn5iEAUdOtHSyqklcLyQDdyL11YVBvYxZrd2YGhw6GR6hxHM',
    alt: 'Saffron & Ember contemporary Indian spiced lamb rack',
    chef: 'Vikramaditya Nair',
    hours: 'Wed – Sun · 18:30 – 23:30',
    dressCode: 'Contemporary Chic',
    neighborhood: 'Mehrauli',
    editorialNote:
      'Overlooking historic sandstone arches, Saffron & Ember reimagines India’s vast regional larder through live-fire discipline and house ferments. Every dish arrives with a crisp sense of place and extraordinary aromatic depth.',
    tastingHighlights: [
      'Smoked Malabar scallop with kokum & fermented black garlic',
      'Wood-fired lamb rack crusted in Tellicherry pepper and mint ash',
      'Heirloom black rice khichdi with aged ghee and charred shallots',
      'Cardamom-infused milk cake with rosehip granita',
    ],
    pairingNote: 'House-crafted botanical infusions, smoked tea pairings, and crisp old-world Rieslings.',
  },
  {
    id: 'osteria-del-borgo',
    name: 'Osteria del Borgo',
    category: 'Italian Dining',
    cuisine: 'Tuscan Trattoria',
    city: 'Florence, Italy',
    rating: '4.9',
    priceAvg: '€95 avg.',
    summary:
      'Hand-cut egg pasta, wild Umbrian truffles, and estate-bottled Chianti Classico.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC12EKSNRmwgi2gtmumTzF5m3pEHK5TqlIPd6YKjuJ4KJO597yRpsxY4_9KlB6hMmG-msFmbxSbd7v4n5YnoL-VC5fwaD6CEwoZZfcC7ktLeeo91KzJ3kwZIJEFHXfqI7cvujrTqZLSyH0Z8ZuavqzFjvJPtXioebkw3c0Zfw9PNGwlLlSkTc7nu69XXrTQfmB8enD1PC_CJoOoMEBEPE4H-lGYo1mm-Z-ZhIu22IE0Un2EVvvEUpS7pD2vh4Y',
    alt: 'Osteria del Borgo handmade tagliolini with shaved black truffle',
    chef: 'Lorenzo Conti',
    hours: 'Daily · 12:30 – 15:00, 19:00 – 22:30',
    dressCode: 'Smart Casual',
    neighborhood: 'Oltrarno',
    editorialNote:
      'Beneath vaulted terracotta ceilings in Florence’s artisan quarter, Osteria del Borgo celebrates three generations of Tuscan pasta craft. Every morning begins with local stone-milled flour and pasture-raised eggs.',
    tastingHighlights: [
      'Hand-cut tagliolini finished with butter and shaved black truffle',
      'Braised Chianina beef cheek over saffron polenta',
      'Ribollita served with first-press Val d’Orcia olive oil',
      'Warm pistachio cantucci dipped in estate Vin Santo',
    ],
    pairingNote: 'Exclusively small-estate Tuscan producers, featuring library vintages of Brunello di Montalcino.',
  },
  {
    id: 'aura-sky-terrace',
    name: 'Aura Sky Terrace',
    category: 'Rooftop Dining',
    cuisine: 'Wood-Fired Mediterranean',
    city: 'Singapore',
    rating: '4.7',
    priceAvg: 'S$165 avg.',
    summary:
      'Open-flame coastal plates, botanical aperitifs, and sweeping twilight skyline views.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAINsR7LLGNeUIeqk6FobtgEhPTfoCBaG7Zf5KC5nS-AoOccAW3rQnrAF581R2y8KfhKksWq1GmgX-FP00js6DOTZy6YfjDep_xbSIrLZeO-N6YB0oPH-LY8elAsrvOBvBPHebSkEKIQ-qgHNHLTTneNyayJ3M9VStT7orzWkjo7Y59GJgE5T1JTjlu_C6kkVVJ2vImHEYMIBuoVaoFGYQYhrTetXrZXvUSacZjLh2_H2hjOGoXJlKqJFs9l9qH',
    alt: 'Aura Sky Terrace twilight rooftop dining overlooking city skyline',
    chef: 'Sofia Marchetti',
    hours: 'Daily · 17:00 – 00:30',
    dressCode: 'Elevated Evening',
    neighborhood: 'Marina Bay',
    editorialNote:
      'Set fifty floors above the waterfront, Aura Sky Terrace pairs breezy Mediterranean generosity with glowing charcoal smoke. Arrive just before sunset for citrus aperitifs as the harbour lights come alive.',
    tastingHighlights: [
      'Charred octopus with preserved lemon, caper leaf, and smoked paprika',
      'Wood-oven flatbread topped with whipped ricotta and wild figs',
      'Whole roasted sea bream with fennel pollen and olive oil',
      'Citrus olive oil cake with rosemary gelato',
    ],
    pairingNote: 'Mediterranean coastal whites, natural orange wines, and herb-distilled spritzes.',
  },
];

export const CUISINE_GUIDES: CuisineGuide[] = [
  {
    id: 'indian',
    name: 'Indian',
    tableCount: '42 Curated Tables',
    description: 'Heirloom spices, slow-cooked dum, and regional coastal kitchens.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpVEXIkeVg-h_3LIqPl9TQJBWMpgTd_0Qp63sqryzRBeI60rUbIJ9gNSvBQEChmx-H02HK5ScnhuL4taoTsezkk8vGwLbIn2rHyOT3MaoybCnHlOIRBKMp4fNu4wFbrbfrQZF73bL_z3pXvNzk1NMudcGqa8Y-hoZt2clE74AemaokymE9phVniDajBCZXdcJNIkVXFtYm-aPrK2mg3YfbRxzk67EYtoX-XXOCbEDKGowSfKYlJQOK6w',
    alt: 'Indian saffron biryani, garlic naan, and whole spices',
    regions: ['Kerala Coast', 'Old Delhi', 'Awadh', 'Chettinad'],
    signatureDishes: [
      { name: 'Awadhi Dum Biryani', origin: 'Lucknow', note: 'Aged basmati sealed with saffron, rosewater, and slow-braised lamb.' },
      { name: 'Malabar Fish Moilee', origin: 'Kerala', note: 'Fresh coconut milk gently poached with ginger, green chili, and curry leaf.' },
      { name: 'Tandoori Black Dal', origin: 'Punjab', note: 'Whole urad lentils simmered overnight over dying embers.' },
    ],
    editorsPick: 'Saffron & Ember',
    editorsCity: 'New Delhi',
  },
  {
    id: 'italian',
    name: 'Italian',
    tableCount: '38 Curated Tables',
    description: 'Handmade sfoglia pasta, aged balsamic, and regional trattorias.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDpcHBKzZhBU_b3A5atueTUjSA5dNuVjFCl_nitw_NaBaUNYTnx0LLdYnK7WOWFR29PGuVe0r5g3VU0cKAGGQPm0LTewx0zgzwmiT_L8xkgl5zhODYKUf0hyris3J8ZKgBhy6bziDLGMS-E0Oya73Awyp3urI-bgVKmBE7WHgtkQFpIdJ2c2IFqQvqXMJxmbhTmInG1TuhUq_ho6NKTDI5Lk-AOz18FMK475GCtDWn3DI4-iZ9BhD-lu8k',
    alt: 'Fresh handmade Italian pasta ribbons with tomatoes and basil',
    regions: ['Emilia-Romagna', 'Tuscany', 'Piedmont', 'Campania'],
    signatureDishes: [
      { name: 'Tajarin al Tartufo', origin: 'Piedmont', note: 'Silky egg-yolk ribbons tossed with cultured butter and shaved white truffle.' },
      { name: 'Cacio e Pepe', origin: 'Lazio', note: 'Emulsified Pecorino Romano and freshly toasted Sarawak black pepper.' },
      { name: 'Tortellini in Brodo', origin: 'Bologna', note: 'Hand-folded pasta parcels steeped in golden capon broth.' },
    ],
    editorsPick: 'Osteria del Borgo',
    editorsCity: 'Florence',
  },
  {
    id: 'japanese',
    name: 'Japanese',
    tableCount: '29 Curated Tables',
    description: 'Kaiseki seasonality, hinoki omakase counters, and artisanal sake.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBimiCR7qVVNvcGdHzTZ7aNzbYRxk24RqndLzi5i_POrg2qlJpiGaubewOw-e5u4SWmU5oxJv4TM_mqnQ2Q9FAACRZyCI1i7PYoasAKoqIqAY6xJdZ_zuOgfdzsQt5EkLLe_udfa9WwqspQDhoHCEjW5r566Uw-QZULdEqqVhIdRbOK83EIxN2a8t73fFdS9iGpj7z652fFcbrLTCE07ZMz6v8obsZJc0Lw_tPbM37kF9jocXDskg1ZUuSG',
    alt: 'Japanese omakase sushi nigiri on hinoki cypress counter',
    regions: ['Kyoto', 'Ginza, Tokyo', 'Kanazawa', 'Hokkaido'],
    signatureDishes: [
      { name: 'Edomae Omakase', origin: 'Tokyo', note: 'Line-caught fish dry-aged for umami and paired with red-vinegar shari.' },
      { name: 'Seasonal Kaiseki', origin: 'Kyoto', note: 'A multi-course meditation on micro-seasons, dashi, and ceramics.' },
      { name: 'Bincho-Tan Yakitori', origin: 'Osaka', note: 'Skewered heritage poultry kissed by white oak charcoal smoke.' },
    ],
    editorsPick: 'Kappo Mizuki',
    editorsCity: 'Kyoto',
  },
  {
    id: 'asian',
    name: 'Asian',
    tableCount: '34 Curated Tables',
    description: 'Delicate Cantonese dim sum, smoky wok hei, and night-market broths.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCKBVfcAji-DeLhJNRW-UiLlVyd-dbDJI2VbirzZLsTT77r61tZO7kRGTJPv9Dn-2Q5nHHf00IE9B0dCyfK2CAW2SHkvqg9q5J3eN5DMLwCoawG1tdt3qTz-YUiNmj9BaHMJ513TesvGk1mGrpznn6m7y4PNtkCUkOT4hvAG0jJWqStls7XpO3dAE8Y7QtKE5q2bvcV52HhZbJXtcQHXKJEpKZuUjvxBesyTdjgFK-S8u0KwAgGeL_i',
    alt: 'Steaming bamboo dim sum baskets and hand-pulled chili noodles',
    regions: ['Hong Kong', 'Bangkok', 'Taipei', 'Singapore'],
    signatureDishes: [
      { name: 'Har Gow & Siu Mai', origin: 'Canton', note: 'Translucent pleated prawn dumplings steamed to order in bamboo.' },
      { name: 'Hand-Pulled Biang Biang', origin: "Xi'an", note: 'Wide chewy noodles glossed in sizzling chili oil and black vinegar.' },
      { name: 'Southern Crab Curry', origin: 'Bangkok', note: 'Fresh lump crab in fragrant turmeric and lemongrass coconut paste.' },
    ],
    editorsPick: 'Jade Harbour House',
    editorsCity: 'Hong Kong',
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    tableCount: '26 Curated Tables',
    description: 'Cold-pressed olive oil, wood-grilled seafood, and sunlit Aegean mezze.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLSUevVzHJKuEDaMrhNzwI7Rm5vvLckSwsXeEBay5QOPh_rhkqYolx36ww8NfN57cWKhEceF7FRi_1AjIUFFFXNO-IACU3oCpOqaTUq-raNzqX9keMjqsS_KVrdzNxNFMfqiJYcZUx2z3ziMB24J-mKKthwO4b16MkKh1vXfMIYqQqPTKb1x9WBQzQ4nqQL6Cx4mQzPpunq-M3dhQF3IUM4FHVI1pIlK_aru4UwBX_NkLQTtiH8qAHzJiePrQtIQ',
    alt: 'Sunlit Mediterranean grilled octopus with lemon and olive oil',
    regions: ['Cyclades', 'Amalfi', 'Levantine Coast', 'Andalusia'],
    signatureDishes: [
      { name: 'Grilled Aegean Octopus', origin: 'Paros', note: 'Slow-braised then charred with oregano, capers, and lemon.' },
      { name: 'Wood-Fired Flatbread', origin: 'Beirut', note: 'Blistered sourdough brushed with za’atar and early-harvest oil.' },
      { name: 'Salt-Baked Sea Bass', origin: 'Mallorca', note: 'Whole wild fish sealed in sea salt and fresh fennel fronds.' },
    ],
    editorsPick: 'Aura Sky Terrace',
    editorsCity: 'Singapore',
  },
  {
    id: 'continental',
    name: 'Continental',
    tableCount: '31 Curated Tables',
    description: 'Classical European sauces, brass-pan roasting, and grand bistro craft.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwYmUw_lf3JybqVB5kgQu34XRVdCYprHQZFbnO_8D2JE-XYPVvew_E40vw1BLpJ2GC_scsKABiadMHoRZidt6LputRz-TIMWWQdzwX_pM5dZZGkmoy-4s4DFJ2rroDOLW0cJjSBfmEzMAbRm_id-WIDVRt3ha1SVQSRGiwvxZXl9JAHIyEq-QcAQPRRkBv2sHYz6ujkAwY6VM7-Q-ktfqkgObArqQ7gnQkdw-IwKBM5spOFIIieCby1jeD2a9O',
    alt: 'Golden-crusted beef Wellington with red wine jus',
    regions: ['Paris', 'Vienna', 'London', 'Zurich'],
    signatureDishes: [
      { name: 'Beef Wellington', origin: 'London', note: 'Dry-aged tenderloin wrapped in wild mushroom duxelles and flaky pastry.' },
      { name: 'Sole Meunière', origin: 'Paris', note: 'Whole Dover sole gently browned in nutty beurre noisette and lemon.' },
      { name: 'Wiener Schnitzel', origin: 'Vienna', note: 'Paper-thin veal cutlet souffléd in clarified butter.' },
    ],
    editorsPick: "L'Atelier Lumière",
    editorsCity: 'Paris',
  },
];

export const EXPERIENCE_MOODS: ExperienceMood[] = [
  {
    id: 'fine-dining',
    kicker: 'White-Tablecloth & Tasting Menus',
    title: 'Fine Dining',
    description: 'Rooms where pacing, acoustics, and culinary precision create an unforgettable evening.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCV_osZIItgzenpJXxv1fCD2K-ryupEa-4BQeRelOGFRwTcxZryeoHZy0joWD7Rpprxku4dB2gaNHSVXa22eK8OCXw8n6vicLoce34TWYnuXeTKZFEBYsYH_6mSQSMapGJyOt66aUFGwHVGS6IaA3SsuEmsfVVMTbfKd6DbZVEdL4TDauGuKRjgewvD9c9TI6FUoSwPmeaTdMHUj-YQBOdIVqpRXRtVtMCACp4jyl4BtrL2lSowkbazxuQ',
    alt: 'Sommelier pouring aged Bordeaux in a candlelit fine dining room',
    spanClass: 'md:col-span-7',
    minHeightClass: 'min-h-[340px]',
    gradientClass: 'bg-gradient-to-t from-light-primary via-light-primary/80 to-transparent',
    curatedSpots: [
      { name: "L'Atelier Lumière", city: 'Paris', vibe: 'Seven-course coastal tasting menu' },
      { name: 'Saffron & Ember', city: 'New Delhi', vibe: 'Live-fire Indian gastronomy' },
      { name: 'Kappo Mizuki', city: 'Kyoto', vibe: 'Intimate ten-seat kaiseki counter' },
    ],
  },
  {
    id: 'street-food',
    kicker: 'Night Markets & Heritage Stalls',
    title: 'Street Food Adventures',
    description: 'Third-generation artisans serving soulful dishes from dawn carts and glowing woks.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBR2ofc5OajpqbiI1Ed5nCrgCwNqGesGUqKAbYf_84WxDwIotRcey241gW4HGbeDwase4BAj3CCS-pepO06r799eHMeJaGVNyk-omxYQPpjI89eL6BMuFbHeUcld9uo6GKjfrL-U5BHkB-CUk0w4bzjXD-qXuT4STMWXZGlOG5nyFHhu6J2hjPViO9o5YfuaPwsdoqsHLvXrCyo2EAeQG2i3L7ZtRwf6WL0LgnO66_-jH4knbfRhvTNRw',
    alt: 'Atmospheric night market street food stall with wok flames',
    spanClass: 'md:col-span-5',
    minHeightClass: 'min-h-[340px]',
    gradientClass: 'bg-gradient-to-t from-light-primary via-light-primary/80 to-transparent',
    curatedSpots: [
      { name: 'Chandni Chowk Dawn Trail', city: 'Old Delhi', vibe: 'Jalebi cauldrons & kulhad chai' },
      { name: 'Yaowarat Night Stalls', city: 'Bangkok', vibe: 'Charcoal-smoked wok noodles' },
      { name: 'Raohe Market Lanterns', city: 'Taipei', vibe: 'Pepper buns straight from clay ovens' },
    ],
  },
  {
    id: 'rooftop-dining',
    kicker: 'Golden Hour Horizons',
    title: 'Rooftop Dining',
    description: 'Open-sky terraces framed by city skylines, sea breezes, and botanical aperitifs.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCapIsAhNs2Drhmho4gLH7vhlgq94GMf7Ob10CNA4YurYl_JVv7eumU1V6KHSFzvHRHRpJRj8t8Oof5LW14eelCogDANX7pac6wkE7f4-MPV2r6cfV-A4191TBdA1nv8GSiJ23DfknM7M9pEXIhU-TAUIShN5SfQrKXMrD-qGF7q0tdt3No1TRudRU0130XiVWN-p-YvN58ShoeJM1ejKyXrS7XBK3SIddhbIfTVlxMQ_D1bNmJ',
    alt: 'Golden hour rooftop cocktails and mezze platter',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-light-primary via-light-primary/80 to-transparent',
    curatedSpots: [
      { name: 'Aura Sky Terrace', city: 'Singapore', vibe: 'Twilight Mediterranean sharing plates' },
      { name: 'Terrazza Belvedere', city: 'Rome', vibe: 'Aperitivo above terracotta domes' },
      { name: 'Solstice Deck', city: 'Lisbon', vibe: 'Atlantic oysters & chilled vinho verde' },
    ],
  },
  {
    id: 'cafe-culture',
    kicker: 'Slow Mornings & Roasteries',
    title: 'Café Culture',
    description: 'Sunlit neighbourhood salons devoted to single-origin brews and laminated pastry.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQ6Ftpn0oBI15hWEwvi6ckVX_UUx8gG2u3SKRwSfvvJ9O7gPbg9-ct4foq-JTX8EmiSICJAMiIToPD-fBtMbXjPMuY5Feb0T8wGj8xkN-9cEXofSnKP2ccIJpmPzNf6T9Q0qQojoRTrN_DIFyirDiXT2an9v07Ewec6aDTHaqe9R_Kd7ndlHwUdMPKb8ulOnS9ZOsBelL0viKSEWNW1vMPJ2hLpU4vJlkgN6pkQ3PZHwpN',
    alt: 'Sunlit European cafe pour-over coffee and flaky croissant',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-light-primary via-light-primary/80 to-transparent',
    curatedSpots: [
      { name: 'Atelier Torréfaction', city: 'Paris', vibe: 'Hand-pour Ethopian lots & brioche' },
      { name: 'Kissa Komorebi', city: 'Tokyo', vibe: 'Flannel-drip coffee & vinyl records' },
      { name: 'Forno & Filtro', city: 'Milan', vibe: 'Marble counters & warm pistachio cornetti' },
    ],
  },
  {
    id: 'luxury-brunch',
    kicker: 'Champagne & Courtyard Tables',
    title: 'Luxury Brunch',
    description: 'Languid weekend mornings beneath glass conservatories and olive-shaded patios.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxAJp1DwuVtCx94iWy-hSf30uLGmSjlEgnKyrG1mRu92uev9GsJIlovU69uiJIF7JAZ8CNhp6mjnmcqalNEkpcJ6iDUinm7jAro4S8QGgME58WMQBaAlJjPgwft3rhhaKLJa7Fvdh_8bfTL2TxjeB62FuABDj8Qo4e5xqMj6NkHUBMAK4uCpsgDN10ijyosprTCfQPkaTToWnu8m6XrvQ8yZiew6T17o6kKdlmkGwNiwC0yaE',
    alt: 'Luxury sunlit brunch spread with champagne and poached eggs',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-light-primary via-light-primary/80 to-transparent',
    curatedSpots: [
      { name: 'The Orangery', city: 'London', vibe: 'Champagne & poached duck eggs' },
      { name: 'Villa Serafina', city: 'Florence', vibe: 'Lemon-grove ricotta pancakes' },
      { name: 'Maison Verre', city: 'Sydney', vibe: 'Harbour oysters & brioche French toast' },
    ],
  },
  {
    id: 'hidden-gems',
    kicker: 'Secret Courtyards & Whispered Addresses',
    title: 'Hidden Food Gems',
    description:
      'Unlisted twelve-seat counters, family-run osterias, and cellar wine bars known only to locals.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDJhUL4oRAbNHTNi9VQPBqDx9OMNPeBdUuzAB92Urufi-dD-jpM5sxQnzDKXQBCEAeKZ2VHs7tj9AxfEFnds1-rRVDfY-tnKVKgoXRFaDBcSZqiGKtNE8I3RxJKHd1KpsDnQxMNjUpwuB-rU91Iq73e80QC7OZIDCS5NIy4qTi8VbnmobPHRIkrZME4rv0M4aiPt3AvFzSKyoNcxb7kyc7B36WuRq-lqLJRYmFqYxXkM4ilPtd01MmMji8',
    alt: 'Cozy tucked-away cobblestone alleyway bistro glowing warmly at dusk',
    spanClass: 'md:col-span-12',
    minHeightClass: 'min-h-[320px]',
    gradientClass: 'bg-gradient-to-r from-light-primary via-light-primary/85 to-transparent',
    curatedSpots: [
      { name: 'Osteria del Borgo', city: 'Florence', vibe: 'Oltrarno cellar table by candlelight' },
      { name: 'Bar Enclave', city: 'Kyoto', vibe: 'Six-seat listening bar & dashi oden' },
      { name: 'La Cave Secrète', city: 'Lyon', vibe: 'Natural Beaujolais & house terrines' },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'indias-street-food-diaries',
    kicker: 'Cover Story · Culture',
    title: "India's Street Food Diaries",
    excerpt:
      "From dawn-lit jalebi cauldrons in Chandni Chowk to midnight coastal skewers in Kochi, an intimate chronicle of the third-generation artisans keeping India's street kitchens alive.",
    author: 'Aarav Kulkarni',
    date: 'Dec 12, 2026',
    readTime: '8 Min Read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBIeah4aHo83izyRlNeT5Hv4DTtttmcWXFCas697j45j3XXU1SUjpoCDXR29btPgRyEw_s2vVCz1WsEvgN41ATX8g0TQUxFLQPt2QicvMlm4j-y0rNdNGGOxHraPp-jbaZwFo0orZCmKzHcfp-uxMzqkxAxM1WkjM9IUOtVOC7M6Bhkfj6jJ7AKR15gJLs_8FIdpWIr8SrJOCbuVPAqZEd38D9zmlKQon1Oj-ra5hzYLWyL2A_O8M6TIqGucHBf',
    alt: 'Old Delhi dawn spice and street food market with steaming terracotta chai cups',
    featured: true,
    pullQuote:
      'In every alleyway, a recipe survives not in ink, but in the rhythm of a ladle striking iron at sunrise.',
    paragraphs: [
      'Before the morning mist lifts off Chandni Chowk, the hiss of batter hitting clarified ghee marks the beginning of the city’s oldest breakfast service. At a brass stall narrower than a doorway, Rajeshwar Verma twists spirals of fermented jalebi with a wrist motion learned from his grandfather in 1962.',
      'Across India, street food is rarely hurried improvisation. It is deeply codified craft—often perfected over decades around a single dish. A vendor who makes only spiced black-chickpea chaat or flaky stuffed kachori adjusts flour hydration, spice roast, and oil temperature by season and humidity.',
      'In Kochi, as fishing boats glide into the harbour after dusk, tiny wooden carts light charcoal braziers for mackerel wrapped in banana leaves. The air fills with crushed black pepper, curry leaves, and shallots sizzling slowly in coconut oil.',
      'To eat on the street with patience is to read the living archive of a city: who migrated there, what grew in nearby soil, and how warmth is offered to strangers without ceremony.',
    ],
  },
  {
    id: 'art-of-fine-dining',
    kicker: 'Gastronomy',
    title: 'The Art of Fine Dining',
    excerpt:
      'Inside the silent choreography of service, pacing, and restraint in modern tasting rooms.',
    author: 'Claire Beaumont',
    date: 'Dec 09, 2026',
    readTime: '6 Min Read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBi48wfcCXCKltZkOcR5QBBau6EqqNPcUlnMycoe1AlJEQ-S6VdnaLhLpULF-if6n46FPDMWd1VWUVOtvUiXUpWbCg_6huGHIm7diYhU4mvD44bYpFv35dj8CzJjZpF0KuQhmVclqTtHo-4ah4uU-ZVyohbThEo9WQzUyHKxPwBQSrVt5-Vn_uey09Em1LNWG3eTVC86Fon9reGgbUTp3xMPSCM9Grfg-IexRQhprroP4dRn97zUtgcm4tK0VsC',
    alt: 'Chefs plating at a Michelin kitchen pass',
    pullQuote:
      'True luxury at the table feels effortless—like arriving at a home where every pause was anticipated.',
    paragraphs: [
      'A great dining room reveals its mastery in the moments between courses. Glasses are quietly replenished without interrupting conversation; plates arrive at exact serving warmth across a table of six; lighting dims almost imperceptibly as evening settles.',
      'Modern tasting rooms are leaving behind theatrical stiffness in favour of warmth and narrative clarity. Chefs are inviting guests closer to the hearth, sharing stories of the fishermen, potters, and farmers who shaped each course.',
      'When restraint replaces spectacle, every single gesture—a linen napkin folded cleanly, a single drop of herb oil, a quiet recommendation—gains lasting emotional weight.',
    ],
  },
  {
    id: 'taste-of-italy',
    kicker: 'Travel & Terroir',
    title: 'A Taste of Italy',
    excerpt:
      "Harvesting olives at dawn in Val d'Orcia and learning why simplicity demands the finest flour.",
    author: 'Marco Bellini',
    date: 'Dec 04, 2026',
    readTime: '7 Min Read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCTCY8jdaFpGryDNR9lDwJ-DtZ-D5NySToJtxnE52u73erHt3dnrXF4t29wvHJAJMJWOdgve_S6pGwVUxc-INELIlyR93mhNGTNd9f8Vok74REWA4GE9gxn1loBDCM3Nl02j6ME59eRv_mGn7wrPwv4WT7dZdzfaksxzxyuEARiRNirZvUOddv5DBOJe3OuiqZ-0d1XcUwLbHmANESIoHjSSRB1C2-JTQZXNXXdFI5YoOIF1L-tnXK3',
    alt: 'Tuscan hillside vineyard lunch table under olive trees',
    pullQuote:
      'Italian cooking hides nothing. With four ingredients on the table, each one has to sing.',
    paragraphs: [
      'In early November, the hills south of Siena glow silver-green as families spread woven nets beneath centuries-old olive trees. By afternoon, crates of bitter green fruit arrive at the local stone mill, emerging hours later as peppery, emerald-hued olio nuovo.',
      'Lunch after the harvest is unpretentious and unforgettable: thick slices of charred country bread rubbed with garlic, drizzled generously with the morning’s first press, and finished with a pinch of sea salt.',
      'That reverence for ingredient provenance explains why a bowl of freshly rolled pasta tossed only with ripe tomatoes and sweet basil can outshine the most intricate tasting menu.',
    ],
  },
  {
    id: 'rise-of-cafe-culture',
    kicker: 'Rituals',
    title: 'The Rise of Café Culture',
    excerpt:
      'How single-origin micro-roasteries and architectural bakeries became the new neighbourhood salon.',
    author: 'Sora Takahashi',
    date: 'Nov 28, 2026',
    readTime: '5 Min Read',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDtOCFcCEylIR5HkgCjrDwgkarv8v4y1ZwUblH4Y7XTIkMpN2FEfVsTaem6ikU8KJymcXwJyImDZaBz6gVl7woNj7MU84ldToxe5ABT-TLazKh6deTr-fVeOplozMd9Jy8LXEkeSUlhJHihIW7IeJd6ECVOw8rXAFztCjzlaXrdkPuCHeC-0W0s7VEOWLBLudzAaDtu2WPshrlLlVNjhGC6qU3UIY-G_3hP1vpp14AID0kHirF40g',
    alt: 'Artisan latte art and ceramic pour-over carafe',
    pullQuote:
      'A good café measures time not in Wi-Fi passwords, but in the cooling curve of a ceramic cup.',
    paragraphs: [
      'From minimalist cedar counters in Kyoto to tiled espresso bars in Lisbon, independent cafés have reclaimed their historic role as civic living rooms. They are places to read a printed journal, sketch quietly, or greet neighbours by name.',
      'Today’s roasters treat coffee with the same terroir-driven precision once reserved for wine: tracing altitude, harvest lot, and washed or natural processing directly back to individual farming cooperatives.',
      'Paired with naturally leavened sourdough pastries baked each morning, the daily coffee ritual has quietly become one of modern life’s finest small luxuries.',
    ],
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'classic-italian-pasta',
    title: 'Classic Italian Pasta',
    time: '25 Mins',
    difficulty: 'Easy',
    servingsBase: 4,
    summary:
      'Silky San Marzano tomato emulsion, sweet basil, and extra-virgin olive oil.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBaMOWhpO_73qCYgRw_LNfBjq87swfQ42HXVXOKoTvhTj-ROj6hIvKmeTdT3k80b5v11JWwJQehXVQcRLnXKYtNCPeoxm2cs4QHDmO1Vnv8sl5bENFE6uzOxqHYa6WCag03GuONTd3yN6OA1YYgfPmOL6sCM9nCq6d6bQnK-jS6XJWeRIMp1XByQ_iEBS0oqwMEuY65CcrNjwhRJYzmdJWGW_WjAb1KmRtBSl1QxkKBA2w5jMZRKQ',
    alt: 'Classic Italian Pasta',
    chefNote:
      'Always finish cooking the pasta directly in the tomato sauce with a splash of starchy boiling water for a glossy restaurant-grade emulsion.',
    ingredients: [
      { amount: 400, unit: 'g', item: 'Bronze-die spaghetti or linguine' },
      { amount: 800, unit: 'g', item: 'Whole peeled San Marzano tomatoes, crushed by hand' },
      { amount: 4, unit: 'tbsp', item: 'Extra-virgin olive oil, plus extra to finish' },
      { amount: 3, unit: 'cloves', item: 'Garlic, thinly sliced' },
      { amount: 1, unit: 'bunch', item: 'Fresh sweet basil leaves' },
      { amount: 60, unit: 'g', item: 'Parmigiano-Reggiano, finely grated' },
      { amount: null, unit: '', item: 'Sea salt & freshly cracked black pepper to taste' },
    ],
    steps: [
      'Bring a large pot of well-salted water to a gentle rolling boil.',
      'Warm the olive oil in a wide skillet over medium-low heat. Add sliced garlic and let it infuse slowly until pale golden and fragrant—do not brown.',
      'Pour in the crushed San Marzano tomatoes and a pinch of sea salt. Simmer uncovered for 12–15 minutes until lightly thickened and glossy.',
      'Cook the pasta until 2 minutes shy of al dente. Transfer directly to the skillet along with ½ cup of starchy pasta water.',
      'Toss vigorously over medium heat for 2 minutes until the sauce clings smoothly to every strand.',
      'Remove from heat, tear in fresh basil leaves, fold in Parmigiano-Reggiano, and finish with a ribbon of raw olive oil.',
    ],
  },
  {
    id: 'creamy-mushroom-risotto',
    title: 'Creamy Mushroom Risotto',
    time: '40 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      'Arborio rice, roasted wild porcini, crispy sage, and 24-month Parmigiano.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAyC2mjPA4ipqnyl_xm0-qBfIrr4S2JBo41nz9ohs5jwkHImTHle3_03IVAzrvSsMlLhLelgscQhrmzGQv2pZzdjaunYnbSX6YkIMTxk1eFnDcvzwFeMlHDMFJUMSrhL_Q1GmHfaJna9PgIFdC0HFDQg3MLaCVdkr7tkk8aQ_b3KgP-aRwnbSTzhGK9lIIMARGU_bjzxdAaLtcz6kXIVAy__IkepUZg-275ed3l3UuwwGpD2myIgaj9og',
    alt: 'Creamy Mushroom Risotto',
    chefNote:
      'The secret to velvet texture is mantecatura—beating cold unsalted butter and grated cheese into the hot rice off the flame.',
    ingredients: [
      { amount: 320, unit: 'g', item: 'Carnaroli or Arborio risotto rice' },
      { amount: 350, unit: 'g', item: 'Wild mushrooms (porcini, chanterelle, cremini), sliced' },
      { amount: 1.2, unit: 'L', item: 'Warm rich vegetable or mushroom stock' },
      { amount: 150, unit: 'ml', item: 'Dry white wine (Pinot Grigio)' },
      { amount: 2, unit: 'shallots', item: 'Finely minced' },
      { amount: 60, unit: 'g', item: 'Cold unsalted butter, cubed' },
      { amount: 80, unit: 'g', item: '24-month Parmigiano-Reggiano, grated' },
      { amount: 10, unit: 'leaves', item: 'Fresh sage' },
    ],
    steps: [
      'Sear the sliced wild mushrooms in olive oil over high heat until caramelized and deeply golden. Season lightly and set aside.',
      'In a heavy-bottomed saucepan, soften the minced shallots gently in a tablespoon of butter until translucent.',
      'Add the rice and toast for 2 minutes, stirring constantly, until the edges turn slightly translucent.',
      'Deglaze with dry white wine and cook until nearly absorbed.',
      'Add warm stock one ladle at a time, stirring often and allowing each addition to absorb before adding the next (about 18–20 minutes).',
      'When the grains are tender with a delicate bite, pull from heat. Beat in cold butter and Parmigiano vigorously until creamy and wave-like.',
      'Fold through most of the roasted mushrooms and top each warm bowl with the remainder and crisp fried sage leaves.',
    ],
  },
  {
    id: 'chocolate-lava-cake',
    title: 'Chocolate Lava Cake',
    time: '20 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      '70% single-origin dark chocolate fondant with a warm molten ganache heart.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDvr_IMVK8AgZg810jVgw8jaFE94zaijtNV-Uj3C58ifVafHKZTarvMrytor5x1V5ZOKm0mlv8miNWvcZdmG5b_bXAwx7mvxjUBtO1V5BQLQDA1GuI2SGg_5YpYVvodIEGD1w2Tibf0Lvh4rtOO8Vpp8RJcMPFf0mlN1use2z5e-G7l3SgseYhKGqexNtRz5MGIu_JMeA8QPbBWEYGiBbPCH1OrhAe2wuq1EYlsy1yFNH7rhNR9ClcVpS6e',
    alt: 'Chocolate Lava Cake',
    chefNote:
      'Bake just until the outer rim feels set while the center still yields softly—every extra minute firms the molten heart.',
    ingredients: [
      { amount: 150, unit: 'g', item: '70% single-origin dark chocolate, finely chopped' },
      { amount: 115, unit: 'g', item: 'Unsalted butter, plus extra for ramekins' },
      { amount: 2, unit: 'whole', item: 'Large eggs, room temperature' },
      { amount: 2, unit: 'yolks', item: 'Large egg yolks, room temperature' },
      { amount: 65, unit: 'g', item: 'Caster sugar' },
      { amount: 35, unit: 'g', item: 'All-purpose flour, sifted' },
      { amount: 1, unit: 'pinch', item: 'Flaky sea salt & unsweetened cocoa for dusting' },
    ],
    steps: [
      'Preheat the oven to 200°C (400°F). Brush four 150ml ramekins generously with melted butter and dust lightly with cocoa powder.',
      'Melt the dark chocolate and butter together gently over a bain-marie, stirring until smooth and glossy. Let cool slightly.',
      'Whisk whole eggs, egg yolks, and caster sugar together until pale, thick, and ribbon-like.',
      'Fold the warm chocolate mixture gently into the whipped eggs using a silicone spatula.',
      'Sift in the flour and sea salt, folding just until no dry streaks remain.',
      'Divide evenly between the prepared ramekins and bake for 10–11 minutes until edges are firm and centers wobble gently.',
      'Rest 1 minute, then carefully invert onto warm dessert plates and serve immediately.',
    ],
  },
  {
    id: 'authentic-butter-chicken',
    title: 'Authentic Indian Butter Chicken',
    time: '50 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      'Charred tandoori chicken simmered in velvety heirloom tomato and kasuri methi gravy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB5JozgmDRsUYaYk84lnSUrPc28v2l_MfS3cvTUYr-58ClT1-Eor7UctSneAvEvpidn1xtzuE1e9-SKw27FAlzogxDY_MbjM6kMsGazoDeSot6khkvsNXtgum5r4DXYBI7VSNUi0ChqfPIGaAk70epGAAZw9O99tUX5E9hn-Lte3t95tTjYsJh0gyM3pGrXpQnNiFL1T6ZewOQyZ80p-Fp_AOqux7C3XBMaCecuWjI9GDb9vXp9wnStT1CPDLGJhuE',
    alt: 'Authentic Indian Butter Chicken',
    chefNote:
      'Lightly crush toasted dried fenugreek leaves (kasuri methi) between your palms right before finishing—it unlocks the unmistakable aroma.',
    ingredients: [
      { amount: 700, unit: 'g', item: 'Boneless chicken thighs, cut into large chunks' },
      { amount: 150, unit: 'g', item: 'Thick Greek yogurt' },
      { amount: 2, unit: 'tbsp', item: 'Ginger-garlic paste' },
      { amount: 1.5, unit: 'tbsp', item: 'Kashmiri red chili powder' },
      { amount: 600, unit: 'g', item: 'Ripe plum tomatoes, halved' },
      { amount: 40, unit: 'g', item: 'Raw cashews, soaked in warm water' },
      { amount: 60, unit: 'g', item: 'Unsalted butter & 80ml heavy cream' },
      { amount: 1, unit: 'tbsp', item: 'Kasuri methi (dried fenugreek leaves), toasted' },
    ],
    steps: [
      'Marinate chicken with yogurt, half the ginger-garlic paste, Kashmiri chili powder, and salt for at least 30 minutes.',
      'Broil or sear the marinated chicken on a cast-iron griddle until lightly charred at the edges. Set aside.',
      'In a heavy pot, simmer tomatoes, soaked cashews, remaining ginger-garlic paste, and a splash of water for 15 minutes until soft.',
      'Blend the tomato mixture until completely silky, then pass through a fine-mesh sieve back into the pot.',
      'Stir in butter, a pinch of garam masala, and a touch of honey. Simmer gently for 8 minutes.',
      'Add the charred chicken and simmer 6–8 minutes until cooked through and steeped in the makhani sauce.',
      'Finish with heavy cream and crushed kasuri methi. Serve hot with blistered garlic naan.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 0,
    quote:
      "The Food Journal led us to a twelve-seat trattoria in Florence we would never have found on our own. It reads like a collector's print magazine and plans like a trusted local friend.",
    name: 'Ananya Mehra',
    initials: 'AM',
    role: 'Architectural Designer · Mumbai',
    avatarBg: 'bg-light-primary text-light-on-primary',
  },
  {
    id: 1,
    quote:
      'Every Sunday starts with their newsletter and a recipe from the test kitchen. Their Creamy Mushroom Risotto has become a permanent ritual at our dinner table.',
    name: 'Julian Rossini',
    initials: 'JR',
    role: 'Wine Importer · London',
    avatarBg: 'bg-light-secondary text-light-on-secondary',
  },
  {
    id: 2,
    quote:
      "The chef profiles capture the soul behind the kitchen pass. Reading Chef Nair's story before visiting Saffron & Ember made the entire tasting menu unforgettable.",
    name: 'Sophie Laurent',
    initials: 'SL',
    role: 'Creative Director · Paris',
    avatarBg: 'bg-light-primary text-light-on-primary',
  },
];
