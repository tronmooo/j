from pydantic import BaseModel, EmailStr
from typing import Optional
import datetime

# Base properties shared by other schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

# Properties required during user creation
class UserCreate(UserBase):
    password: str

# Properties available via API (never expose password)
class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime.datetime

    class Config:
        from_attributes = True # Pydantic V2 uses this instead of orm_mode
