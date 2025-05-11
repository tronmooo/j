import enum
from sqlalchemy import Column, Integer, String, Float, Enum
from sqlalchemy.orm import relationship

from app.database.session import Base

class ServiceType(str, enum.Enum):
    VET = "Vet"
    GROOMER = "Groomer"
    SITTER = "Sitter"
    WALKER = "Walker"
    TRAINER = "Trainer"
    OTHER = "Other"

class ServiceProvider(Base):
    __tablename__ = "service_providers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    service_type = Column(Enum(ServiceType), nullable=False, index=True)
    address = Column(String, nullable=True)
    phone_number = Column(String, nullable=True)
    website = Column(String, nullable=True)
    description = Column(String, nullable=True) # Optional extra details
    latitude = Column(Float, nullable=True, index=True) # For geolocation
    longitude = Column(Float, nullable=True, index=True) # For geolocation

    # Future: Could add relationships to ratings, operating hours, etc.
