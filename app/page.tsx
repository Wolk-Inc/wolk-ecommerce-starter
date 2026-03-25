import { ProductCard } from '../components/ProductCard'
import { products } from '../lib/products'

export default function HomePage() {
  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1>Premium ecommerce starter</h1>
      <p>Launch a polished storefront faster with reusable product and checkout patterns from Wolk Inc.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
        {products.map((product) => (
          <ProductCard key={product.slug} name={product.name} price={product.price} />
        ))}
      </div>
    </main>
  )
}
