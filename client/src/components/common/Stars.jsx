export default function Stars({ value = 5 }) {
  return <span className="stars" aria-label={`${value} out of 5 stars`}>★★★★★</span>;
}
