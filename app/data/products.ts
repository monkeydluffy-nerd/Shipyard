export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  imageAlt: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "ridge-daypack",
    name: "Ridge Daypack",
    category: "Packs",
    price: 89,
    description:
      "A lightweight, weather-ready daypack with a considered place for everything. Built for the long way round.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Olive hiking backpack resting outdoors",
    badge: "Bestseller",
  },
  {
    id: "summit-bottle",
    name: "Summit Bottle",
    category: "Drinkware",
    price: 34,
    description:
      "Double-wall stainless steel keeps your coffee warm and your water cold, from first light to last trailhead.",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Reusable stainless steel water bottle",
  },
  {
    id: "trailhead-cap",
    name: "Trailhead Cap",
    category: "Apparel",
    price: 28,
    description:
      "A breathable, broken-in cap with an adjustable fit and a little extra shade for the miles ahead.",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Classic cap in a neutral outdoor setting",
    badge: "New",
  },
  {
    id: "camp-light",
    name: "Camp Light",
    category: "Camp",
    price: 56,
    description:
      "Soft, adjustable light for late dinners, slow mornings, and finding your way back to the tent.",
    image:
      "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Warm light at a campsite after sunset",
  },
  {
    id: "field-notes",
    name: "Field Notes Set",
    category: "Essentials",
    price: 18,
    description:
      "Three pocket-sized notebooks for trail maps, passing thoughts, and the places you want to remember.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Open notebook ready for a handwritten note",
  },
  {
    id: "weekender-tote",
    name: "Weekender Tote",
    category: "Packs",
    price: 64,
    description:
      "Room for the essentials and then some, in a sturdy canvas carryall made to leave town on a whim.",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Durable canvas bag ready for a weekend away",
    badge: "Staff pick",
  },
  {
    id: "trek-poles",
    name: "Trek Poles",
    category: "Trail gear",
    price: 72,
    description:
      "Light, packable support for steep climbs and steady descents. Adjust the fit in a few quick turns.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Hikers following a mountain trail",
  },
  {
    id: "wool-camp-socks",
    name: "Wool Camp Socks",
    category: "Apparel",
    price: 24,
    description:
      "A soft merino blend that keeps feet comfortable on the trail and warm around the fire.",
    image:
      "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Cozy knit wool socks",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
