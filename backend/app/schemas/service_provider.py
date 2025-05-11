from typing import Optional
from pydantic import BaseModel, HttpUrl, Field
from app.models.service_provider import ServiceType # Import the enum

# Shared properties
class ServiceProviderBase(BaseModel):
    name: str = Field(..., min_length=1, description="Name of the service provider")
    service_type: ServiceType
    address: Optional[str] = None
    phone_number: Optional[str] = None
    website: Optional[HttpUrl] = None
    description: Optional[str] = None
    latitude: Optional[float] = Field(None, ge=-90, le=90, description="Latitude")
    longitude: Optional[float] = Field(None, ge=-180, le=180, description="Longitude")

    class Config:
        use_enum_values = True # Use enum values (e.g., "Vet") instead of members (ServiceType.VET)

# Properties to receive via API on creation
class ServiceProviderCreate(ServiceProviderBase):
    pass # Inherits all fields from Base, all are required or optional as defined there

# Properties to receive via API on update
class ServiceProviderUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, description="Name of the service provider")
    service_type: Optional[ServiceType] = None
    address: Optional[str] = None
    phone_number: Optional[str] = None
    website: Optional[HttpUrl] = None
    description: Optional[str] = None
    latitude: Optional[float] = Field(None, ge=-90, le=90, description="Latitude")
    longitude: Optional[float] = Field(None, ge=-180, le=180, description="Longitude")

    class Config:
        use_enum_values = True

# Properties to return to client
class ServiceProvider(ServiceProviderBase):
    id: int

    class Config:
        from_attributes = True # Enable ORM mode to read data from SQLAlchemy models

