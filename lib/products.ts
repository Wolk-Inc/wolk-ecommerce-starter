export type Product = {
  slug: string
  name: string
  price: string
  category: string
  description: string
  bestFit: string
  service: string
  icon: string
  tags: string[]
  highlights: string[]
}

export const products: Product[] = [
  {
    slug: 'aurora-carry',
    name: 'Aurora Carry',
    price: '$280',
    category: 'Accessories',
    description: 'A structured daily carry piece designed for premium merchandising and minimalist product storytelling.',
    bestFit: 'Fashion, accessories, premium gifting',
    service: 'Web Development',
    icon: 'A',
    tags: ['luxury retail', 'accessories', 'editorial PDP'],
    highlights: [
      'Built for premium product-detail storytelling',
      'Ideal for polished editorial photography blocks',
      'Strong fit for brand-led ecommerce launches',
    ],
  },
  {
    slug: 'strata-jacket',
    name: 'Strata Jacket',
    price: '$420',
    category: 'Outerwear',
    description: 'A premium outerwear placeholder with room for fit notes, variant selection, and high-consideration checkout UX.',
    bestFit: 'Apparel teams, DTC lifestyle brands',
    service: 'Web Development',
    icon: 'S',
    tags: ['outerwear', 'variants', 'high AOV'],
    highlights: [
      'Supports variant-rich apparel experiences',
      'Useful for size-guide and fabric storytelling layouts',
      'Matches premium cart and checkout conversion flows',
    ],
  },
  {
    slug: 'noir-loom',
    name: 'Noir Loom Throw',
    price: '$190',
    category: 'Home',
    description: 'A home-goods styled product demo for brands that want tactile merchandising and slower, richer product narratives.',
    bestFit: 'Home decor, interiors, gifting',
    service: 'Web Development',
    icon: 'N',
    tags: ['home decor', 'rich copy', 'gifting'],
    highlights: [
      'Good fit for design-led content blocks',
      'Lets teams demo editorial upsell sections',
      'Works well for gifting collections and bundles',
    ],
  },
  {
    slug: 'atlas-runner',
    name: 'Atlas Runner',
    price: '$165',
    category: 'Footwear',
    description: 'A footwear starter item aimed at brands balancing clear specs, strong conversion cues, and visual polish.',
    bestFit: 'Footwear, activewear, modern retail teams',
    service: 'Web Development',
    icon: 'R',
    tags: ['footwear', 'conversion', 'mobile PDP'],
    highlights: [
      'Optimized for size, fit, and quick-decision merchandising',
      'Useful for performance and activewear storefronts',
      'Works with compact but premium checkout flows',
    ],
  },
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}
