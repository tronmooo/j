from sqlalchemy.orm import Session
from app import models, schemas

def get_pet(db: Session, pet_id: int, owner_id: int):
    # Ensure pet belongs to the owner making the request
    return db.query(models.Pet).filter(models.Pet.id == pet_id, models.Pet.owner_id == owner_id).first()

def get_pets_by_owner(db: Session, owner_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.Pet).filter(models.Pet.owner_id == owner_id).offset(skip).limit(limit).all()

def create_pet(db: Session, pet: schemas.PetCreate, owner_id: int):
    db_pet = models.Pet(**pet.model_dump(), owner_id=owner_id)
    db.add(db_pet)
    db.commit()
    db.refresh(db_pet)
    return db_pet

def update_pet(db: Session, pet_id: int, pet_update: schemas.PetUpdate, owner_id: int):
    db_pet = get_pet(db, pet_id=pet_id, owner_id=owner_id)
    if db_pet:
        update_data = pet_update.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_pet, key, value)
        db.commit()
        db.refresh(db_pet)
    return db_pet

def delete_pet(db: Session, pet_id: int, owner_id: int):
    db_pet = get_pet(db, pet_id=pet_id, owner_id=owner_id)
    if db_pet:
        db.delete(db_pet)
        db.commit()
    return db_pet
