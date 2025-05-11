from fastapi import APIRouter, Query
from typing import List

router = APIRouter()

@router.get("/search", summary="Search for pet food/products (Chewy/Amazon stub)")
def search_products(q: str = Query(...)):
    # Stub: In production, integrate with Chewy.com or Amazon APIs
    return {
        "results": [
            {"name": "Blue Buffalo Dog Food", "price": "$39.99", "link": "https://www.chewy.com/blue-buffalo"},
            {"name": "Purina Cat Chow", "price": "$18.99", "link": "https://www.amazon.com/purina-cat-chow"}
        ],
        "note": "This is a stub. Integrate Chewy/Amazon APIs for real data."
    }
