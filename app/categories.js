export const CATEGORY_TREE = {
  "Shirts & Tops": [
    "T-Shirt",
    "Longsleeve",
    "Tank Top & Crop Top",
    "Worker Shirt & Polo"
  ],
  "Hoodies & Jackets": [
    "Hoodie",
    "Zip Hoodie",
    "Sweatshirt & Sweater",
    "Jacket & Vest"
  ],
  "Patches & Pins": [
    "Patch",
    "Backpatch",
    "Pin & Badge"
  ],
  "Caps & Beanies": [
    "Cap",
    "Beanie & Hat",
    "Bandana & Scarf"
  ],
  "Bags & Accessories": [
    "Bag & Backpack",
    "Wallet & Keychain",
    "Jewelry & Wristband",
    "Socks & Underwear"
  ],
  "Flags, Mugs & Collectibles": [
    "Flag & Poster",
    "Mug & Glass",
    "Collectible & Gift"
  ],
  "Music (Vinyl, CD & Tape)": [
    "Vinyl",
    "CD & Boxset",
    "Cassette"
  ]
};

export const MAIN_CATEGORIES = Object.keys(CATEGORY_TREE).sort((a, b) => a.localeCompare(b));

export const SUBCATEGORY_OPTIONS = Object.entries(CATEGORY_TREE)
  .flatMap(([cat, subs]) => subs.map((sub) => ({ value: sub, tab: cat })))
  .sort((a, b) => a.value.localeCompare(b.value));
