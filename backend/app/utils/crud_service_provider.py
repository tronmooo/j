from typing import List, Optional
from sqlalchemy.orm import Session

from app.models import ServiceProvider
from app.schemas import ServiceProviderCreate, ServiceProviderUpdate

def get_service_provider(db: Session, provider_id: int) -> Optional[ServiceProvider]:
    """Gets a single service provider by ID."""
    return db.query(ServiceProvider).filter(ServiceProvider.id == provider_id).first()

def get_service_providers(db: Session, skip: int = 0, limit: int = 100) -> List[ServiceProvider]:
    """Gets a list of service providers with pagination."""
    # TODO: Add filtering by location, service type, etc.
    return db.query(ServiceProvider).offset(skip).limit(limit).all()

def create_service_provider(db: Session, provider: ServiceProviderCreate) -> ServiceProvider:
    """Creates a new service provider."""
    db_provider = ServiceProvider(**provider.model_dump())
    db.add(db_provider)
    db.commit()
    db.refresh(db_provider)
    return db_provider

def update_service_provider(
    db: Session, db_provider: ServiceProvider, provider_in: ServiceProviderUpdate
) -> Optional[ServiceProvider]:
    """Updates an existing service provider."""
    update_data = provider_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_provider, key, value)
    db.add(db_provider)
    db.commit()
    db.refresh(db_provider)
    return db_provider

def delete_service_provider(db: Session, provider_id: int) -> Optional[ServiceProvider]:
    """Deletes a service provider by ID."""
    db_provider = get_service_provider(db, provider_id)
    if db_provider:
        db.delete(db_provider)
        db.commit()
    return db_provider # Returns the deleted object or None if not found
