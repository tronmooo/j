from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.database.session import get_db
from app.utils import crud_pet, dependencies
import os

router = APIRouter()

@router.post("/", response_model=schemas.Pet, status_code=status.HTTP_201_CREATED)
def create_pet_for_user(
    pet: schemas.PetCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Create a new pet for the current logged-in user.
    """
    return crud_pet.create_pet(db=db, pet=pet, owner_id=current_user.id)


@router.get("/", response_model=List[schemas.Pet])
def read_user_pets(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Retrieve pets owned by the current logged-in user.
    """
    pets = crud_pet.get_pets_by_owner(db, owner_id=current_user.id, skip=skip, limit=limit)
    return pets


@router.get("/{pet_id}", response_model=schemas.Pet)
def read_pet(
    pet_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Retrieve a specific pet by ID, ensuring it belongs to the current user.
    """
    db_pet = crud_pet.get_pet(db, pet_id=pet_id, owner_id=current_user.id)
    if db_pet is None:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")
    return db_pet


@router.put("/{pet_id}", response_model=schemas.Pet)
def update_user_pet(
    pet_id: int,
    pet_update: schemas.PetUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Update a pet owned by the current user.
    """
    db_pet = crud_pet.update_pet(db, pet_id=pet_id, pet_update=pet_update, owner_id=current_user.id)
    if db_pet is None:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")
    return db_pet


@router.delete("/{pet_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_pet(
    pet_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Delete a pet owned by the current user.
    """
    deleted_pet = crud_pet.delete_pet(db, pet_id=pet_id, owner_id=current_user.id)
    if deleted_pet is None:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")
    return None # Return None for 204 status code


@router.post("/{pet_id}/photo", response_model=schemas.Pet)
def upload_pet_photo(
    pet_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Upload or update a pet's photo. Only the owner can update their pet's photo.
    """
    db_pet = crud_pet.get_pet(db, pet_id=pet_id, owner_id=current_user.id)
    if db_pet is None:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")

    # Save uploaded file
    photos_dir = "static/pet_photos"
    os.makedirs(photos_dir, exist_ok=True)
    ext = os.path.splitext(file.filename)[1]
    filename = f"pet_{pet_id}{ext}"
    file_path = os.path.join(photos_dir, filename)
    with open(file_path, "wb") as f:
        f.write(file.file.read())
    # Update photo_url
    db_pet.photo_url = f"/{photos_dir}/{filename}"
    db.commit()
    db.refresh(db_pet)
    return db_pet
