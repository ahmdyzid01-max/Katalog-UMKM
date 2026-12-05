// src/App.tsx
import MerchantList from './Components/MerchantList'
import { merchants } from './Data/merchants'
import ProductList from './Components/ProdukList'
import { products } from './Data/products'

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      <ProductList products={products} />

      <section className="merchant-section">
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
      </section>
    </main>
  )
}

export default App