export function ProductCard({ name, price }: { name: string; price: string }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.06)' }}>
      <div style={{ height: 180, borderRadius: 12, background: 'linear-gradient(135deg, #eef3ff, #dfe8ff)' }} />
      <h3>{name}</h3>
      <p>{price}</p>
    </div>
  )
}
