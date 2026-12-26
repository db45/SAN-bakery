// Fill these in when the bakery confirms them. Empty values show clearly marked placeholders on the page.
export const site = {
  name: 'SAN Home Pastries',
  city: 'Vijayawada',
  whatsapp: '918309512641', // digits with country code, no + or spaces, e.g. '919876543210'
  instagram: 'san_home_pastries', // handle, no @
  email: 'sanhomepastries@gmail.com',
  onlinePayments: false, // switch on once a payment account (e.g. Razorpay) is set up
};

export const sizes = ['½ kg', '1 kg', '1½ kg', '2 kg', '3 kg', '4 kg'];
export const flavours = ['Chocolate', 'Vanilla'];

// Estimated prices. 1, 1½ and 2 kg, the white & gold cake and the combo come from the bakery's handwritten
// list (26 Dec 2026); ½, 3 and 4 kg and the other lines are still from the WhatsApp list (19 Dec 2026).
// A range means the list gave that size twice; null shows "Ask us".
// The final price depends on the design and is confirmed on WhatsApp.
export type Price = number | [number, number] | null;

export const priceChart: Record<string, Record<string, Price>> = {
  '½ kg': { Chocolate: [700, 800], Vanilla: [500, 600] },
  '1 kg': { Chocolate: 1300, Vanilla: 1100 },
  '1½ kg': { Chocolate: 2000, Vanilla: 1600 },
  '2 kg': { Chocolate: 2600, Vanilla: 2200 },
  '3 kg': { Chocolate: 3500, Vanilla: null },
  '4 kg': { Chocolate: 4500, Vanilla: null },
};

// Other lines on the same list.
export const specials = [
  { id: 'choc-overloaded', name: 'Chocolate overloaded', size: '1 kg', price: 1500 },
  { id: 'fruit-vanilla', name: 'Fruit vanilla cake', size: '', price: 1300 },
  { id: 'white-gold', name: 'White & gold cake', size: '3 kg vanilla', price: 3500 },
];

export const fixedItems = [
  { id: 'cupcake-box', slugs: ['cupcake-box'], name: 'Box of 6 cupcakes', detail: 'Chocolate or vanilla, swirled buttercream.', prices: { Vanilla: 300, Chocolate: 400 } },
  { id: 'combo', slugs: ['pearl-initials', 'cupcake-box'], name: '½ kg cake + 6 cupcakes combo', detail: 'A half-kilo cake with six cupcakes to match, in any design.', prices: { Vanilla: 1300, Chocolate: 1600 } },
];

export const lowest = (p: Price) => (p == null ? null : Array.isArray(p) ? p[0] : p);

export function waLink(text: string) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}

const inr = (n: number) => n.toLocaleString('en-IN');
export const rupees = (p: Price) => (p == null ? 'Ask us' : Array.isArray(p) ? `₹${inr(p[0])}–${inr(p[1])}` : `₹${inr(p)}`);
