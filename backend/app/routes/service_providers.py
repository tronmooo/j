from typing import List, Any, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

# Adjust imports based on the new location relative to app/
from app import schemas, models, utils
from app.api import deps # Assuming deps is still correctly referenced from app.api

router = APIRouter()

@router.post("/", response_model=schemas.ServiceProvider)
def create_service_provider(
    *,
    db: Session = Depends(deps.get_db),
    provider_in: schemas.ServiceProviderCreate,
    current_user: models.User = Depends(deps.get_current_active_user) # Require auth to create
) -> Any:
    """
    Create new service provider. (Requires authentication)
    """
    provider = utils.crud_service_provider.create_service_provider(db=db, provider=provider_in)
    return provider

@router.get("/", response_model=List[schemas.ServiceProvider])
def read_service_providers(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = Query(100, ge=1, le=200),
    # TODO: Add query parameters for lat, lon, radius, service_type, etc.
    # lat: Optional[float] = Query(None, description="User's latitude"),
    # lon: Optional[float] = Query(None, description="User's longitude"),
    # radius_km: Optional[float] = Query(None, description="Search radius in kilometers"),
    # service_type: Optional[models.ServiceType] = Query(None, description="Filter by service type")
) -> Any:
    """
    Retrieve service providers. No authentication required initially.
    Supports pagination. Future: Add location and type filtering.
    """
    # Currently just gets all providers
    providers = utils.crud_service_provider.get_service_providers(db, skip=skip, limit=limit)
    # TODO: Implement filtering logic here if lat/lon/radius/type provided
    return providers

@router.get("/{provider_id}", response_model=schemas.ServiceProvider)
def read_service_provider(
    *,
    db: Session = Depends(deps.get_db),
    provider_id: int,
) -> Any:
    """
    Get service provider by ID.
    """
    provider = utils.crud_service_provider.get_service_provider(db=db, provider_id=provider_id)
    if not provider:
        raise HTTPException(status_code=404, detail="Service provider not found")
    return provider

@router.put("/{provider_id}", response_model=schemas.ServiceProvider)
def update_service_provider(
    *,
    db: Session = Depends(deps.get_db),
    provider_id: int,
    provider_in: schemas.ServiceProviderUpdate,
    current_user: models.User = Depends(deps.get_current_active_user) # Require auth to update
) -> Any:
    """
    Update a service provider. (Requires authentication)
    """
    provider = utils.crud_service_provider.get_service_provider(db=db, provider_id=provider_id)
    if not provider:
        raise HTTPException(status_code=404, detail="Service provider not found")
    # Add authorization check if needed (e.g., only admins can update)
    provider = utils.crud_service_provider.update_service_provider(
        db=db, db_provider=provider, provider_in=provider_in
    )
    return provider

@router.delete("/{provider_id}", response_model=schemas.ServiceProvider)
def delete_service_provider(
    *,
    db: Session = Depends(deps.get_db),
    provider_id: int,
    current_user: models.User = Depends(deps.get_current_active_user) # Require auth to delete
) -> Any:
    """
    Delete a service provider. (Requires authentication)
    """
    provider = utils.crud_service_provider.get_service_provider(db=db, provider_id=provider_id)
    if not provider:
        raise HTTPException(status_code=404, detail="Service provider not found")
    # Add authorization check if needed
    deleted_provider = utils.crud_service_provider.delete_service_provider(db=db, provider_id=provider_id)
    return deleted_provider
