import Link from 'next/link'

export default function CheckoutPage() {
  return (
    <main className="shell section">
      <div className="stack" style={{ gap: 18 }}>
        <span className="eyebrow">Checkout</span>
        <h1 className="section-title">Polished checkout flow with clear conversion states</h1>
        <p className="section-copy">
          Use this layout as a starting point for shipping, billing, promo codes, trust badges, and payment method
          integration in a real storefront.
        </p>
      </div>

      <div className="detail-layout" style={{ paddingTop: 28 }}>
        <section className="card product-card">
          <div className="stack">
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: 8 }}>Shipping details</h3>
              <p className="card-copy">Capture address, delivery preferences, and branded order notes in this area.</p>
            </div>
            <div className="panel">
              <h4>Included in the starter</h4>
              <ul className="list">
                <li>Structured shipping and billing step layout</li>
                <li>Sticky order summary pattern for desktop checkout</li>
                <li>CTA-ready confirmation flow for post-purchase upsells</li>
              </ul>
            </div>
          </div>
        </section>

        <aside className="detail-sidebar">
          <h2 style={{ margin: 0 }}>Checkout summary</h2>
          <div className="summary-grid">
            <div className="summary-row">
              <span>Items</span>
              <strong>2 products</strong>
            </div>
            <div className="summary-row">
              <span>Total</span>
              <strong>$756</strong>
            </div>
          </div>
          <div className="actions">
            <a className="btn" href="https://wolkinc.com/contact">
              Request full build
            </a>
            <Link href="/cart" className="btn-secondary">
              Back to cart
            </Link>
          </div>
        </aside>
      </div>
    </main>
  )
}

