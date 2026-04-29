import { useMemo, useState } from 'react'
import './App.css'
import { compareProducts, getProducts } from './api/client'
import ResultsPage from './pages/ResultsPage'

function App() {
  const [products, setProducts] = useState([])
  const [selected, setSelected] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ q: '', category: '' })
  const [weights, setWeights] = useState({ price: 30, safety: 40, usability: 30 })
  const [activePreset, setActivePreset] = useState('balanced')

  const productMap = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products])
  const categories = useMemo(() => [...new Set(products.map((p) => p.category).filter(Boolean))], [products])

  const normalizedWeights = useMemo(() => {
    const total = weights.price + weights.safety + weights.usability || 1
    return {
      price: Number((weights.price / total).toFixed(3)),
      safety: Number((weights.safety / total).toFixed(3)),
      usability: Number((weights.usability / total).toFixed(3)),
    }
  }, [weights])

  const loadProducts = async (nextFilters = filters) => {
    setLoading(true)
    setError('')
    try {
      const data = await getProducts({ q: nextFilters.q, category: nextFilters.category, limit: 12 })
      setProducts(data.items)
      setSelected((prev) => prev.filter((id) => data.items.some((p) => p.id === id)))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleProduct = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]))
  }

  const runCompare = async () => {
    if (selected.length < 2) return setError('최소 2개 상품을 선택해줘')
    setLoading(true)
    setError('')
    try {
      const data = await compareProducts({ productIds: selected, weights: normalizedWeights })
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const applyPreset = (preset) => {
    if (preset === 'balanced') setWeights({ price: 30, safety: 40, usability: 30 })
    if (preset === 'value') setWeights({ price: 50, safety: 30, usability: 20 })
    if (preset === 'safety') setWeights({ price: 20, safety: 60, usability: 20 })
    setActivePreset(preset)
  }

  return (
    <main className="app-shell">
      <section className="top-card">
        <div className="top-row">
          <strong>BabyCare Compare</strong>
          <span className="dot" />
        </div>
        <h1>엄마를 위한 안전한 선택</h1>
        <p>신뢰도 높은 리뷰와 안전성 중심으로 추천해요</p>
      </section>

      <section className="search-card">
        <input
          value={filters.q}
          onChange={(e) => setFilters((prev) => ({ ...prev, q: e.target.value }))}
          placeholder="브랜드/상품 검색"
        />
        <button onClick={() => loadProducts()} disabled={loading}>검색</button>
      </section>

      <section className="chip-row">
        <button className={filters.category === '' ? 'chip active' : 'chip'} onClick={() => { const n = { ...filters, category: '' }; setFilters(n); loadProducts(n) }}>전체</button>
        {categories.map((c) => (
          <button key={c} className={filters.category === c ? 'chip active' : 'chip'} onClick={() => { const n = { ...filters, category: c }; setFilters(n); loadProducts(n) }}>{c}</button>
        ))}
      </section>

      <section className="weight-card">
        <div className="preset-row">
          <button className={activePreset === 'balanced' ? 'mini active' : 'mini'} onClick={() => applyPreset('balanced')}>균형형</button>
          <button className={activePreset === 'value' ? 'mini active' : 'mini'} onClick={() => applyPreset('value')}>가성비</button>
          <button className={activePreset === 'safety' ? 'mini active' : 'mini'} onClick={() => applyPreset('safety')}>안전우선</button>
        </div>
      </section>

      <section className="product-grid">
        {products.map((p) => (
          <article key={p.id} className={selected.includes(p.id) ? 'product-card selected' : 'product-card'}>
            <p className="badge">Safety {p.rating}</p>
            <h3>{p.name}</h3>
            <p className="meta">{p.brand} · 리뷰 {p.reviewCount}</p>
            <p className="price">{p.price.toLocaleString()}원</p>
            <button className="compare-btn" onClick={() => toggleProduct(p.id)}>
              {selected.includes(p.id) ? '선택됨' : '비교에 추가'}
            </button>
          </article>
        ))}
      </section>

      <section className="action-card">
        <span>선택 {selected.length}개</span>
        <button onClick={runCompare} disabled={loading || selected.length < 2}>비교하기</button>
      </section>

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">로딩 중...</p>}

      <ResultsPage result={result} productMap={productMap} />
    </main>
  )
}

export default App
