from pydantic import BaseModel
from typing import Optional
import datetime

class MealBase(BaseModel):
    food_item: str
    calories: Optional[float] = None
    portion_size: Optional[str] = None
    scheduled: Optional[bool] = False
    timestamp: Optional[datetime.datetime] = None

class MealCreate(MealBase):
    pet_id: int # Required when creating

class MealUpdate(MealBase):
   pass # Define fields that can be updated

class Meal(MealBase):
    id: int
    pet_id: int
    timestamp: datetime.datetime # Make non-optional in response

    class Config:
        from_attributes = True
