interface RatingLabelProps {
  rating: number
}

export default function RatingLabel({ rating }: RatingLabelProps) {
  if (rating >= 4.5) {
    return <p className="rating-label rating-high">Sangat Direkomendasikan</p>
  }
  if (rating >= 4.0) {
    return <p className="rating-label rating-mid">Cukup Baik</p>
  }
  return <p className="rating-label rating-low">Perlu Peningkatan</p>
}
