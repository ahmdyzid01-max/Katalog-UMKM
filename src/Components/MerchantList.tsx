
import type { Merchant } from '../types/merchants';
import MerchantCard from './MerchantCard';

interface MerchantListProps {
  merchants: Merchant[];
}

function MerchantList({ merchants }: MerchantListProps) {
  const totalMerchants = merchants.length;

  const openMerchants = merchants.filter(
    (merchant) => merchant.is_open
  ).length;

  return (
    <section className="merchant-section">
      <div className="merchant-heading">
        <h2>Direktori Mitra UMKM</h2>

        <p>
          Menampilkan {totalMerchants} mitra
          ({openMerchants} sedang buka)
        </p>
      </div>

      {merchants.length === 0 ? (
        <p className="empty-message">
          Belum ada mitra yang terdaftar.
        </p>
      ) : (
        <div className="merchant-grid">
          {merchants.map((merchant) => (
            <MerchantCard
              key={merchant.id}
              merchant={merchant}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MerchantList;
