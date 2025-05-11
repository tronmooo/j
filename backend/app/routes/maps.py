from fastapi import APIRouter, Query
from typing import List

router = APIRouter()

@router.get("/nearby-vets", summary="Find nearby veterinarians using Google Maps API (stub)")
def get_nearby_vets(lat: float = Query(...), lng: float = Query(...)):
    # Stub: In production, call Google Maps Places API
    return {
        "results": [
            {"name": "Happy Paws Vet Clinic", "address": "123 Main St", "distance_km": 1.2},
            {"name": "Healthy Tails Animal Hospital", "address": "456 Oak Ave", "distance_km": 2.5}
        ],
        "note": "This is a stub. Integrate Google Maps Places API for real data."
    }
