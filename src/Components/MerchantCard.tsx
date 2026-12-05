import type { Merchant, MerchantTier } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import RatingLabel from './RatingLabel'
import StatusBadge from './StatusBadge'

interface MerchantCardProps {
  merchant: Merchant
}

const tierBadge: Record<
  MerchantTier,
  { label: string; variant: 'success' | 'warning' | 'neutral' }
> = {
  verified: { label: 'Verified', variant: 'success' },
  unggulan: { label: 'Unggulan', variant: 'warning' },
  reguler: { label: 'Reguler', variant: 'neutral' },
}

export default function MerchantCard({ merchant }: MerchantCardProps) {
  const tier = tierBadge[merchant.tier]

  return (
    <article
      className={`merchant-card${merchant.is_open ? '' : ' merchant-closed'}`}
    >
      <div className="merchant-badges">
        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
        <StatusBadge label={tier.label} variant={tier.variant} />
      </div>
      <h3>{merchant.name}</h3>
      <p>{merchant.city}</p>
      <p>⭐ {merchant.rating.toFixed(1)}</p>
      <RatingLabel rating={merchant.rating} />
      <p>{formatMinOrder(merchant.min_order)}</p>
      {merchant.promo_text && (
        <div className="promo-box">🎉 {merchant.promo_text}</div>
      )}
    </article>
  )
}
