from sqlalchemy.orm import Session
from app import models, schemas

def create_lost_pet(db: Session, lost_pet: schemas.LostPetCreate, owner_id: int):
    db_lost_pet = models.LostPet(**lost_pet.model_dump(), owner_id=owner_id)
    db.add(db_lost_pet)
    db.commit()
    db.refresh(db_lost_pet)
    return db_lost_pet

def get_lost_pets(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.LostPet).offset(skip).limit(limit).all()
