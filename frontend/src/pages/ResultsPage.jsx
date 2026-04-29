import ScoreCard from '../components/ScoreCard'

export default function ResultsPage({ result, productMap }) {
  if (!result) return null

  return (
    <section className="panel result-panel">
      <h2>비교 결과</h2>
      <p className="winner">
        추천 상품: <strong>{productMap[result.summary.winnerProductId]?.name || result.summary.winnerProductId}</strong>
      </p>
      <p className="reason">{result.summary.reason}</p>

      <div className="scores">
        {result.scores.map((score, idx) => {
          const product = productMap[score.productId]
          return (
            <ScoreCard
              key={score.productId}
              rank={idx + 1}
              item={{
                ...score,
                name: product?.name || `상품 ${score.productId}`,
              }}
            />
          )
        })}
      </div>
    </section>
  )
}
