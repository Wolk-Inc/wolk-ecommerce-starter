import Link from 'next/link'
import { products } from '../../lib/products'

const cartItems = products.slice(0, 2)

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price.replace(/[^0-9.]/g, '')), 0)

  return (
    <main className="shell section">
      <div className="stack" style={{ gap: 18 }}>
        <span className="eyebrow">Cart</span>
        <h1 className="section-title">Review your premium storefront basket</h1>
        <p className="section-copy">
          This starter includes a clean cart summary pattern, pricing breakdowns, and a simple path into checkout.
        </p>
      </div>

      <div className="detail-layout" style={{ paddingTop: 28 }}>
        <section className="stack">
          {cartItems.map((item) => (
            <article key={item.slug} className="card product-card">
              <div className="product-card-top">
                <div>
                  <span className="pill">{item.category}</span>
                  <h3 style={{ fontSize: '1.6rem', marginTop: 12 }}>{item.name}</h3>
                  <p className="card-copy">{item.description}</p>
                </div>
                <strong style={{ fontSize: '1.2rem' }}>{item.price}</strong>
              </div>
              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <aside className="detail-sidebar">
          <h2 style={{ margin: 0 }}>Order summary</h2>
          <div className="summary-grid">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(0)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>Free</strong>
            </div>
            <div className="summary-row">
              <span>Tax estimate</span>
              <strong>${(subtotal * 0.08).toFixed(0)}</strong>
            </div>
          </div>
          <div className="actions">
            <Link href="/checkout" className="btn">
              Continue to checkout
            </Link>
            <Link href="/products" className="btn-secondary">
              Keep browsing
            </Link>
          </div>
        </aside>
      </div>
    </main>
  )
}

