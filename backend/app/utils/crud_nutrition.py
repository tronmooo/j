from sqlalchemy.orm import Session
from app import models, schemas
import datetime

def get_meal(db: Session, meal_id: int, owner_id: int):
    # Join Pet to check owner_id
    return db.query(models.Meal).join(models.Pet).filter(
        models.Meal.id == meal_id, models.Pet.owner_id == owner_id
    ).first()

def get_meals_by_pet(db: Session, pet_id: int, owner_id: int, skip: int = 0, limit: int = 100):
    # Ensure pet belongs to owner before fetching meals
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id, models.Pet.owner_id == owner_id).first()
    if not pet:
        return [] # Or raise HTTPException(status_code=404, detail="Pet not found or not owned by user")
    return db.query(models.Meal).filter(models.Meal.pet_id == pet_id).order_by(models.Meal.timestamp.desc()).offset(skip).limit(limit).all()

def create_meal(db: Session, meal: schemas.MealCreate, owner_id: int):
     # Ensure pet belongs to owner before creating meal
    pet = db.query(models.Pet).filter(models.Pet.id == meal.pet_id, models.Pet.owner_id == owner_id).first()
    if not pet:
         return None # Or raise exception
    db_meal = models.Meal(**meal.model_dump(exclude={'pet_id'}), pet_id=meal.pet_id)
    if db_meal.timestamp is None: # Set default timestamp if not provided
        db_meal.timestamp = datetime.datetime.utcnow()
    db.add(db_meal)
    db.commit()
    db.refresh(db_meal)
    return db_meal

def delete_meal(db: Session, meal_id: int, owner_id: int):
    db_meal = get_meal(db, meal_id=meal_id, owner_id=owner_id)
    if db_meal:
        db.delete(db_meal)
        db.commit()
    return db_meal
