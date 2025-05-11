from pydantic import BaseModel
from typing import Optional
import datetime
from app.models.pet import PetSpecies # Import Enum

# Shared properties
class PetBase(BaseModel):
    name: str
    species: PetSpecies
    breed: Optional[str] = None
    birth_date: Optional[datetime.date] = None
    weight: Optional[float] = None

# Properties for creation
class PetCreate(PetBase):
    pass

# Properties for updating
class PetUpdate(PetBase):
   pass # Or define specific fields that can be updated

# Properties returned by API
class Pet(PetBase):
    id: int
    owner_id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True
