from pydantic import BaseModel
from typing import Optional
import datetime

class AppointmentBase(BaseModel):
    vet_name: Optional[str] = None
    location: Optional[str] = None
    date: datetime.datetime
    reason: Optional[str] = None
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pet_id: int

class AppointmentUpdate(AppointmentBase):
    reminder_sent: Optional[bool] = None

class Appointment(AppointmentBase):
    id: int
    pet_id: int
    reminder_sent: bool
    created_at: datetime.datetime

    class Config:
        from_attributes = True
