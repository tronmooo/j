from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.database.session import get_db
from app.utils import crud_lost_pet, dependencies

router = APIRouter()

@router.post("/", response_model=schemas.LostPet, status_code=status.HTTP_201_CREATED)
def create_lost_pet_report(
    lost_pet: schemas.LostPetCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Create a new lost pet report for the current logged-in user.
    """
    return crud_lost_pet.create_lost_pet(db=db, lost_pet=lost_pet, owner_id=current_user.id)


@router.get("/", response_model=List[schemas.LostPet])
def read_lost_pet_reports(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """
    Retrieve all lost pet reports. This is a public endpoint.
    """
    lost_pets = crud_lost_pet.get_lost_pets(db, skip=skip, limit=limit)
    return lost_pets
