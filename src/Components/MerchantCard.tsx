
import type { Merchant } from '../types/merchants';

interface MerchantCardProps {
  merchant: Merchant;
}

function MerchantCard({ merchant }: MerchantCardProps) {
  const tierLabels = {
    reguler: 'Reguler',
    unggulan: 'Unggulan',
    verified: 'Verified',
  };

  return (
    <article className="merchant-card">
      <div className="merchant-card-header">
        <div>
          <h3>{merchant.name}</h3>
          <p>{merchant.city}</p>
        </div>

        <span className={`tier-badge tier-${merchant.tier}`}>
          {tierLabels[merchant.tier]}
        </span>
      </div>

      <div className="merchant-card-info">
        <p>
          Minimal Order: Rp
          {merchant.min_order.toLocaleString('id-ID')}
        </p>

        <p>Rating: {merchant.rating}</p>

        <p>
          Status: {merchant.is_open ? 'Sedang Buka' : 'Tutup'}
        </p>
      </div>

      {merchant.promo_text && (
        <div className="merchant-promo">
          <strong>Promo:</strong>
          <p>{merchant.promo_text}</p>
        </div>
      )}
    </article>
  );
}

export default MerchantCard;
