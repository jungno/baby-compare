export default function ComparisonTable({ products }) {
  if (!products.length) return <p>아직 선택된 상품이 없어요.</p>

  return (
    <table className="compare-table">
      <thead>
        <tr>
          <th>이름</th>
          <th>브랜드</th>
          <th>가격</th>
          <th>평점</th>
          <th>리뷰수</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>{p.brand}</td>
            <td>{p.price.toLocaleString()}원</td>
            <td>{p.rating}</td>
            <td>{p.reviewCount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
