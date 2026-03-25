import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug } from '../../../lib/products'

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  return (
    <main className="shell detail-layout">
      <section className="detail-copy">
        <span className="eyebrow">{product.category}</span>
        <h1 className="detail-title">{product.name}</h1>
        <div className="price-line">
          <strong>{product.price}</strong>
          <span className="meta-copy">Ready to drop into a premium Next.js storefront experience.</span>
        </div>
        <p className="section-copy">{product.description}</p>
        <div className="tag-row">
          {product.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="hero-visual" style={{ minHeight: 380 }}>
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

      <aside className="detail-sidebar">
        <span className="pill">{product.price}</span>
        <div className="summary-grid">
          <div className="summary-row">
            <span>Fulfillment</span>
            <strong>Starter-ready</strong>
          </div>
          <div className="summary-row">
            <span>Experience fit</span>
            <strong>{product.bestFit}</strong>
          </div>
          <div className="summary-row">
            <span>Relevant template</span>
            <strong>{product.service}</strong>
          </div>
        </div>
        <div className="actions">
          <Link href="/checkout" className="btn">
            Start checkout
          </Link>
          <Link href="/cart" className="btn-secondary">
            View cart
          </Link>
        </div>
        <div>
          <h3 style={{ marginTop: 0 }}>Why this starter works</h3>
          <ul className="list">
            {product.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p className="footer-note">
          Built by <a href="https://wolkinc.com">Wolk Inc</a> for teams shipping premium DTC storefronts quickly.
        </p>
      </aside>
    </main>
  )
}

