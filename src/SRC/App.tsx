import MerchantList from './components/MerchantList'
import { merchants } from './data/merchants'

export default function App() {
  return (
    <main>
      {/* biarkan bagian Produk dari kelas tetap di sini */}
      <section className="merchant-section">
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
      </section>
    </main>
  )
}
