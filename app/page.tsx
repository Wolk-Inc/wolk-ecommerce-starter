import Link from 'next/link'
import { ProductCard } from '../components/ProductCard'
import { products } from '../lib/products'

export default function HomePage() {
  return (
    <main>
      <section className="shell hero">
        <div className="stack">
          <span className="eyebrow">Wolk Inc starter</span>
          <h1>Premium ecommerce starter for modern lifestyle storefronts</h1>
          <p>
            Ship a polished Next.js commerce experience with luxury-leaning merchandising, catalog routes, cart,
            checkout, and CTA patterns already in place.
          </p>
          <div className="actions">
            <Link href="/products" className="btn">
              Browse catalog
            </Link>
            <a href="https://wolkinc.com/contact" className="btn-secondary">
              Request customization
            </a>
          </div>
          <div className="metrics">
            <div className="metric">
              <strong>4</strong>
              <span className="meta-copy">ready-to-style product experiences out of the box</span>
            </div>
            <div className="metric">
              <strong>3</strong>
              <span className="meta-copy">core commerce routes: catalog, cart, and checkout</span>
            </div>
            <div className="metric">
              <strong>1</strong>
              <span className="meta-copy">clear base for premium DTC storefront delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-panel" />
          <div className="hero-device">
            <div className="frame-left">
              <span />
              <span />
              <span />
              <span />
              <div className="visual-grid">
                <div />
                <div />
              </div>
            </div>
            <div className="frame-right">
              <div className="visual-grid">
                <div />
                <div />
              </div>
              <div className="visual-chip" />
            </div>
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="stack" style={{ gap: 16, marginBottom: 28 }}>
          <span className="eyebrow">Catalog starter</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 3.3rem)' }}>
            Sample products included to help you ship and demo faster
          </h2>
          <p className="section-copy">
            Each card below is wired for listing, detail, cart, and checkout flows so teams can focus on product
            styling, content, and conversion tuning.
          </p>
        </div>

        <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
        </div>
      </section>
    </main>
  )
}
