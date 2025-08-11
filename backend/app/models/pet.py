from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey, Enum as SQLEnum, DateTime
from sqlalchemy.orm import relationship
from app.database.session import Base
import datetime
import enum

class PetSpecies(str, enum.Enum):
    dog = "dog"
    cat = "cat"
    other = "other"

class Pet(Base):
    __tablename__ = "pets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    species = Column(SQLEnum(PetSpecies), nullable=False)
    breed = Column(String, nullable=True)
    birth_date = Column(Date, nullable=True)
    weight = Column(Float, nullable=True) # Consider units (e.g., kg)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner = relationship("User", back_populates="pets")
    meals = relationship("Meal", back_populates="pet", cascade="all, delete-orphan")
    appointments = relationship("Appointment", back_populates="pet", cascade="all, delete-orphan")
    lost_pet_reports = relationship("LostPet", back_populates="pet", cascade="all, delete-orphan")
