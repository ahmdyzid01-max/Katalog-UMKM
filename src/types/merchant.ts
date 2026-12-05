export type MerchantTier = 'reguler' | 'unggulan' | 'verified'

export interface Merchant {
  id: number
  name: string
  city: string
  tier: MerchantTier
  rating: number // skala 1.0 – 5.0
  is_open: boolean
  min_order: number // Rupiah, 0 = tanpa minimal order
  promo_text?: string
}
