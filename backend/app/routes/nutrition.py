from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.database.session import get_db
from app.utils import crud_nutrition, crud_pet, dependencies # Need crud_pet to verify ownership

router = APIRouter()

@router.post("/pets/{pet_id}/meals", response_model=schemas.Meal, status_code=status.HTTP_201_CREATED)
def create_meal_for_pet(
    pet_id: int,
    meal: schemas.MealCreate, # Note: MealCreate already requires pet_id in its schema, this might be slightly redundant, but path param makes API clearer
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Log a meal for a specific pet owned by the current user.
    Ensures the pet_id in the path matches the one in the payload if provided,
    and verifies ownership.
    """
    # Verify pet ownership first
    db_pet = crud_pet.get_pet(db, pet_id=pet_id, owner_id=current_user.id)
    if not db_pet:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")

    # Ensure pet_id in payload matches path parameter if both are present
    if meal.pet_id != pet_id:
         raise HTTPException(status_code=400, detail="Pet ID in path does not match Pet ID in request body")

    created_meal = crud_nutrition.create_meal(db=db, meal=meal, owner_id=current_user.id)
    # crud_nutrition.create_meal already checks ownership via pet_id again, but the check above is faster
    if created_meal is None:
         # This case should ideally not happen if the first check passed, but handles edge cases
         raise HTTPException(status_code=404, detail="Failed to create meal, pet not found or ownership mismatch")
    return created_meal


@router.get("/pets/{pet_id}/meals", response_model=List[schemas.Meal])
def read_meals_for_pet(
    pet_id: int,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Retrieve meal history for a specific pet owned by the current user.
    """
    # crud_nutrition.get_meals_by_pet handles ownership check internally now
    meals = crud_nutrition.get_meals_by_pet(db, pet_id=pet_id, owner_id=current_user.id, skip=skip, limit=limit)
    # If pet wasn't found/owned, crud returns [], which is correct for this endpoint
    return meals


@router.delete("/meals/{meal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_meal_for_user(
    meal_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Delete a meal log entry. Ensures the meal belongs to a pet owned by the user.
    """
    deleted_meal = crud_nutrition.delete_meal(db, meal_id=meal_id, owner_id=current_user.id)
    if deleted_meal is None:
        raise HTTPException(status_code=404, detail="Meal not found or user does not have permission")
    return None

# Future enhancement: Add endpoints for scheduled meals (reminders)
# Future enhancement: Add endpoint to calculate nutritional summary (may need external API)
