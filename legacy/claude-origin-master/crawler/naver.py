import os
import re
import hashlib
import requests
from dotenv import load_dotenv

load_dotenv()

NAVER_CLIENT_ID = os.getenv("NAVER_CLIENT_ID", "")
NAVER_CLIENT_SECRET = os.getenv("NAVER_CLIENT_SECRET", "")
NAVER_SHOPPING_URL = "https://openapi.naver.com/v1/search/shop.json"

BABY_DEMO = [
    {
        "naver_id": "demo_stroller_001",
        "name": "조이 라이트트랙스 4 접이식 유모차",
        "brand": "Joie",
        "category": "유모차/웨건",
        "price": 289000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.6,
        "review_count": 892,
        "description": "경량 5.9kg, 원터치 접이식, 뒤로 눕히기 가능, 신생아부터 사용 가능",
    },
    {
        "naver_id": "demo_stroller_002",
        "name": "도나도나 에코 유모차 2024",
        "brand": "DonaDona",
        "category": "유모차/웨건",
        "price": 459000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.8,
        "review_count": 2341,
        "description": "양대면 기능, 대용량 바구니, 통기성 좋은 시트, UV 차단 캐노피",
    },
    {
        "naver_id": "demo_stroller_003",
        "name": "페도라 S4 유모차 풀패키지",
        "brand": "Fedora",
        "category": "유모차/웨건",
        "price": 399000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.5,
        "review_count": 1540,
        "description": "4륜 서스펜션, 대형 바구니 32L, 6단 등받이 조절",
    },
    {
        "naver_id": "demo_carseat_001",
        "name": "다이치 퍼스트세이프 360 회전 카시트",
        "brand": "Daiichi",
        "category": "카시트",
        "price": 520000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.7,
        "review_count": 3215,
        "description": "360도 회전, 신생아부터 4세, ISOFIX 장착, 통풍시트",
    },
    {
        "naver_id": "demo_carseat_002",
        "name": "브라이택스 이볼바 카시트",
        "brand": "Britax",
        "category": "카시트",
        "price": 750000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.9,
        "review_count": 1567,
        "description": "독일 ADAC 최우수 등급, 안전 충격 흡수 설계, 최대 18kg",
    },
    {
        "naver_id": "demo_carseat_003",
        "name": "조이 트릴로직스 카시트",
        "brand": "Joie",
        "category": "카시트",
        "price": 380000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.6,
        "review_count": 2100,
        "description": "신생아~12세 롱런, 10단 높이 조절, 통기성 메쉬 시트",
    },
    {
        "naver_id": "demo_formula_001",
        "name": "남양 임페리얼드림 XO 1단계",
        "brand": "남양유업",
        "category": "분유",
        "price": 38000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.4,
        "review_count": 5678,
        "description": "0~6개월 신생아용, DHA·ARA 함유, 모유 단백질 비율 적용",
    },
    {
        "naver_id": "demo_formula_002",
        "name": "매일 앱솔루트 명작 2단계",
        "brand": "매일유업",
        "category": "분유",
        "price": 42000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.5,
        "review_count": 4320,
        "description": "6~12개월, 유청단백질 60% 함유, 모유 지방구막 성분(MFGM)",
    },
    {
        "naver_id": "demo_diaper_001",
        "name": "하기스 네이처메이드 기저귀 NB",
        "brand": "Huggies",
        "category": "기저귀",
        "price": 25000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.5,
        "review_count": 12450,
        "description": "천연 무형광 소재, 새벽 누수 방지, 허리밴드 부드러움",
    },
    {
        "naver_id": "demo_diaper_002",
        "name": "마미포코 팬티형 기저귀 M",
        "brand": "Mamypoko",
        "category": "기저귀",
        "price": 22000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.3,
        "review_count": 8900,
        "description": "360도 밴드, 촉촉한 내면, 6~12시간 흡수력",
    },
    {
        "naver_id": "demo_carrier_001",
        "name": "에르고베이비 옴니 360 아기띠",
        "brand": "Ergobaby",
        "category": "아기띠/힙시트",
        "price": 195000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.8,
        "review_count": 4321,
        "description": "4가지 방향 착용, 신생아~20kg, 인체공학 설계, 메쉬 통기성",
    },
    {
        "naver_id": "demo_bottle_001",
        "name": "닥터브라운 내추럴 젖병 세트",
        "brand": "Dr.Brown's",
        "category": "젖병/수유용품",
        "price": 45000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.7,
        "review_count": 8901,
        "description": "흡입력 방지 내부 환기 시스템, BPA Free, 120ml+240ml 세트",
    },
    {
        "naver_id": "demo_thermometer_001",
        "name": "브라운 IRT-6520 귀체온계",
        "brand": "Braun",
        "category": "체온계/건강용품",
        "price": 58000,
        "image_url": "",
        "product_url": "#",
        "mall_name": "데모스토어",
        "rating": 4.7,
        "review_count": 6700,
        "description": "1초 측정, Age Precision 기술, 8가지 색상 표시",
    },
]

_CATEGORY_ICONS = {
    "유모차": "🛒",
    "카시트": "🚗",
    "분유": "🍼",
    "기저귀": "👶",
    "아기띠": "🤱",
    "젖병": "🍼",
    "체온계": "🌡️",
}


def get_category_icon(category: str) -> str:
    for k, v in _CATEGORY_ICONS.items():
        if k in category:
            return v
    return "🍼"


def _clean_title(title: str) -> str:
    return re.sub(r"<[^>]+>", "", title)


def _make_naver_id(item: dict) -> str:
    pid = item.get("productId", "")
    if pid:
        return f"naver_{pid}"
    link = item.get("link", "")
    return f"link_{hashlib.md5(link.encode()).hexdigest()[:12]}"


def _parse_item(item: dict) -> dict:
    return {
        "naver_id": _make_naver_id(item),
        "name": _clean_title(item.get("title", "")),
        "brand": item.get("brand", ""),
        "category": item.get("category2") or item.get("category1", ""),
        "price": int(item.get("lprice", 0) or 0),
        "image_url": item.get("image", ""),
        "product_url": item.get("link", ""),
        "mall_name": item.get("mallName", ""),
        "rating": 0.0,
        "review_count": 0,
        "description": item.get("maker", ""),
    }


def search_products(query: str, display: int = 20, sort: str = "sim") -> list[dict]:
    if not NAVER_CLIENT_ID or not NAVER_CLIENT_SECRET:
        kw = query.lower()
        matched = [
            p for p in BABY_DEMO
            if kw in p["name"].lower()
            or kw in p["category"].lower()
            or kw in p["brand"].lower()
            or kw in p["description"].lower()
        ]
        return matched if matched else BABY_DEMO

    headers = {
        "X-Naver-Client-Id": NAVER_CLIENT_ID,
        "X-Naver-Client-Secret": NAVER_CLIENT_SECRET,
    }
    params = {"query": query, "display": display, "sort": sort}
    resp = requests.get(NAVER_SHOPPING_URL, headers=headers, params=params, timeout=10)
    resp.raise_for_status()
    return [_parse_item(item) for item in resp.json().get("items", [])]
