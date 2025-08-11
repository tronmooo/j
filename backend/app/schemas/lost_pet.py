from pydantic import BaseModel
from typing import Optional
import datetime

# Shared properties
class LostPetBase(BaseModel):
    pet_name: str
    description: str
    last_seen_location: str
    contact_info: str
    amber_alert: Optional[bool] = False
    pet_id: Optional[int] = None


# Properties for creation
class LostPetCreate(LostPetBase):
    pass

# Properties for updating
class LostPetUpdate(LostPetBase):
   pass

# Properties returned by API
class LostPet(LostPetBase):
    id: int
    owner_id: int
    reported_at: datetime.datetime

    class Config:
        from_attributes = True
