# API 명세 초안 (v0)

Base URL: `http://localhost:4000/api`

## 1) Health
### GET `/health`
- response: `{ "status": "ok", "db": true }`

## 2) Products
### GET `/products`
- query:
  - `q` (optional): 검색어
  - `category` (optional)
  - `page` (default 1)
  - `limit` (default 20)
- response:
```json
{
  "items": [
    {
      "id": 101,
      "name": "제품명",
      "brand": "브랜드",
      "price": 199000,
      "rating": 4.6,
      "reviewCount": 312
    }
  ],
  "pagination": { "page": 1, "limit": 20, "total": 134 }
}
```

### GET `/products/:id`
- response:
```json
{
  "id": 101,
  "name": "제품명",
  "brand": "브랜드",
  "price": 199000,
  "specs": { "weight": "3.2kg", "material": "PP" },
  "pros": ["장점1"],
  "cons": ["단점1"],
  "sourceUrl": "https://..."
}
```

## 3) Compare
### POST `/compare`
- body:
```json
{
  "productIds": [101, 205, 309],
  "weights": {
    "price": 0.3,
    "safety": 0.4,
    "usability": 0.3
  }
}
```
- response:
```json
{
  "summary": {
    "winnerProductId": 205,
    "reason": "안전성/사용성 점수 우위"
  },
  "scores": [
    {
      "productId": 101,
      "total": 78.2,
      "breakdown": { "price": 24.0, "safety": 31.0, "usability": 23.2 }
    }
  ],
  "ranking": [205, 101, 309]
}
```

## 4) Ingestion (관리자/배치)
### POST `/admin/crawl`
- 설명: 크롤링 작업 트리거(초기엔 비활성/보호)

### POST `/admin/import`
- 설명: 수집 데이터 DB 적재

---

## 에러 포맷
```json
{
  "message": "validation error",
  "code": "INVALID_INPUT"
}
```
