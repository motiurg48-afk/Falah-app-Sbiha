export const AGRO_CATEGORIES = [
  'Feed & Animal Fodder',
  'Poultry Rearing',
  'Agro Inputs',
  'Farm Equipment',
  'Seeds & Saplings',
  'Supplements',
  'Agri Books',
  'Farm Gadgets',
  'Packaged Agro Products',
  'Other Essentials',
] as const;

export const FASHION_LEGACY_CATEGORIES = [
  'Abaya',
  'Abaya Set',
  'Hijab',
  'Khimar Set',
  'Cotton Borkha',
  'Fashion',
  'Accessories',
  'Books',
  'Gadgets',
  'Home Essentials',
];

export const CATEGORY_KEY_MAP: Record<string, string> = {
  // legacy fashion-era category IDs kept so old products still resolve
  Abaya: 'cat_Abaya',
  'Abaya Set': 'cat_AbayaSet',
  Hijab: 'cat_Hijab',
  'Khimar Set': 'cat_KhimarSet',
  'Cotton Borkha': 'cat_CottonBorkha',
  Fashion: 'cat_Fashion',
  Accessories: 'cat_Accessories',
  Books: 'cat_Books',
  Gadgets: 'cat_Gadgets',
  'Home Essentials': 'cat_HomeEssentials',
  // new agro categories
  'Feed & Animal Fodder': 'cat_FeedFodder',
  'Poultry Rearing': 'cat_Poultry',
  'Agro Inputs': 'cat_AgroInputs',
  'Farm Equipment': 'cat_FarmEquipment',
  'Seeds & Saplings': 'cat_SeedsSaplings',
  Supplements: 'cat_Supplements',
  'Agri Books': 'cat_AgriBooks',
  'Farm Gadgets': 'cat_FarmGadgets',
  'Packaged Agro Products': 'cat_PackagedAgro',
  'Other Essentials': 'cat_OtherEssentials',
};

export function categoryKey(category: string): string {
  return CATEGORY_KEY_MAP[category] ?? 'cat_Fashion';
}
