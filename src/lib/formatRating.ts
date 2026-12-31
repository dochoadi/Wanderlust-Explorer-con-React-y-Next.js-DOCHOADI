// 4.9 → "4,9" y 5 → "5,0"
export function formatRating(rating: number) {
  return rating.toFixed(1).replace(".", ",");
}
