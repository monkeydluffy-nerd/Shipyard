export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  imageAlt: string;
  badge?: string;
  priority?: boolean;
};

export const products: Product[] = [
  {
    id: "ridge-daypack",
    name: "Ridge Daypack",
    category: "Packs",
    price: 89,
    description:
      "A lightweight, weather-ready daypack with a considered place for everything. Built for the long way round.",
    image: "/shipyard/products/ridge-daypack.webp",
    imageAlt: "Olive hiking backpack resting outdoors",
    badge: "Bestseller",
    priority: true,
  },
  {
    id: "summit-bottle",
    name: "Summit Bottle",
    category: "Drinkware",
    price: 34,
    description:
      "Double-wall stainless steel keeps your coffee warm and your water cold, from first light to last trailhead.",
    image: "/shipyard/products/summit-bottle.webp",
    imageAlt: "Reusable stainless steel water bottle",
  },
  {
    id: "trailhead-cap",
    name: "Trailhead Cap",
    category: "Apparel",
    price: 28,
    description:
      "A breathable, broken-in cap with an adjustable fit and a little extra shade for the miles ahead.",
    image: "/shipyard/products/trailhead-cap.webp",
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
    image: "/shipyard/products/camp-light.webp",
    imageAlt: "Warm light at a campsite after sunset",
  },
  {
    id: "field-notes",
    name: "Field Notes Set",
    category: "Essentials",
    price: 18,
    description:
      "Three pocket-sized notebooks for trail maps, passing thoughts, and the places you want to remember.",
    image: "/shipyard/products/field-notes.webp",
    imageAlt: "Open notebook ready for a handwritten note",
  },
  {
    id: "weekender-tote",
    name: "Weekender Tote",
    category: "Packs",
    price: 64,
    description:
      "Room for the essentials and then some, in a sturdy canvas carryall made to leave town on a whim.",
    image: "/shipyard/products/weekender-tote.webp",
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
    image: "/shipyard/products/trek-poles.webp",
    imageAlt: "Hikers following a mountain trail",
  },
  {
    id: "wool-camp-socks",
    name: "Wool Camp Socks",
    category: "Apparel",
    price: 24,
    description:
      "A soft merino blend that keeps feet comfortable on the trail and warm around the fire.",
    image: "/shipyard/products/wool-camp-socks.webp",
    imageAlt: "Cozy knit wool socks",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
