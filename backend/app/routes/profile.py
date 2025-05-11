from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import Optional
import shutil
import os
from app import schemas, models
from app.database.session import get_db
from app.api.deps import get_current_active_user

router = APIRouter()

UPLOAD_DIR = "app/static/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("/me", response_model=schemas.User)
def get_profile(current_user: models.User = Depends(get_current_active_user)):
    return current_user

@router.put("/me", response_model=schemas.User)
def update_profile(
    name: Optional[str] = Form(None),
    phone: Optional[str] = Form(None),
    address: Optional[str] = Form(None),
    birthday: Optional[str] = Form(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    if name is not None:
        user.name = name
    if phone is not None:
        user.phone = phone
    if address is not None:
        user.address = address
    if birthday is not None:
        user.birthday = birthday
    db.commit()
    db.refresh(user)
    return user

@router.post("/me/photo", response_model=schemas.User)
def upload_profile_photo(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    ext = os.path.splitext(file.filename)[1]
    filename = f"user_{current_user.id}{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)
    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    user.photo_url = f"/static/uploads/{filename}"
    db.commit()
    db.refresh(user)
    return user

@router.put("/me/password", status_code=status.HTTP_204_NO_CONTENT)
def reset_password(
    new_password: str = Form(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    from app.utils.security import get_password_hash
    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    user.hashed_password = get_password_hash(new_password)
    db.commit()
    return None

@router.post("/pets/{pet_id}/photo", response_model=schemas.Pet)
def upload_pet_photo(
    pet_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id, models.Pet.owner_id == current_user.id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")
    ext = os.path.splitext(file.filename)[1]
    filename = f"pet_{pet.id}{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)
    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    pet.photo_url = f"/static/uploads/{filename}"
    db.commit()
    db.refresh(pet)
    return pet
