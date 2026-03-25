import Link from 'next/link'
import type { Product } from '../lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card product-card">
      <div className="product-card-top">
        <div className="icon-badge">{product.icon}</div>
        <span className="pill">{product.price}</span>
      </div>

      <div className="stack" style={{ gap: 12 }}>
        <div>
          <h3>{product.name}</h3>
          <p className="card-copy">{product.description}</p>
        </div>
        <div className="tag-row">
          {product.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="card-panels">
        <div className="panel">
          <h4>Best fit for</h4>
          <p className="card-copy">{product.bestFit}</p>
        </div>

        <div className="panel">
          <h4>Relevant service</h4>
          <p style={{ marginTop: 0, fontWeight: 700 }}>{product.service}</p>
          <div className="link-stack">
            <Link href={`/products/${product.slug}`} className="inline-link">
              View product
            </Link>
            <Link href="/checkout" className="inline-link">
              Start checkout
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
