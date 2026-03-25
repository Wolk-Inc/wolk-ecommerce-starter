import { ProductCard } from '../../components/ProductCard'
import { products } from '../../lib/products'

export default function ProductsPage() {
  return (
    <main className="shell section">
      <div className="stack" style={{ gap: 18 }}>
        <span className="eyebrow">Catalog</span>
        <h1 className="section-title">Signature pieces for a premium storefront starter</h1>
        <p className="section-copy">
          Use the included product routes, styling system, and checkout flow as a base for luxury retail,
          fashion, gifting, and lifestyle commerce builds.
        </p>
      </div>

      <div className="grid" style={{ marginTop: 28 }}>
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  )
}

