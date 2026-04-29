export default function ScoreCard({ item, rank }) {
  return (
    <div className="score-card">
      <div className="score-head">
        <p className="rank">#{rank}</p>
        <h3>{item.name}</h3>
      </div>
      <p className="total">총점 {item.total}</p>
      <p className="score-detail">
        가격 {item.breakdown.price.toFixed(1)} · 안전 {item.breakdown.safety.toFixed(1)} · 사용성 {item.breakdown.usability.toFixed(1)}
      </p>
    </div>
  )
}
