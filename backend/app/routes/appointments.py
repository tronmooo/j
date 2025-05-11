from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.database.session import get_db
from app.utils import crud_appointment, crud_pet, dependencies

router = APIRouter()

@router.post("/pets/{pet_id}/appointments", response_model=schemas.Appointment, status_code=status.HTTP_201_CREATED)
def create_appointment_for_pet(
    pet_id: int,
    appointment: schemas.AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Create an appointment for a specific pet owned by the current user.
    """
    # Verify pet ownership
    db_pet = crud_pet.get_pet(db, pet_id=pet_id, owner_id=current_user.id)
    if not db_pet:
        raise HTTPException(status_code=404, detail="Pet not found or not owned by user")

    if appointment.pet_id != pet_id:
        raise HTTPException(status_code=400, detail="Pet ID in path does not match Pet ID in request body")

    created_appointment = crud_appointment.create_appointment(db=db, appointment=appointment, owner_id=current_user.id)
    if created_appointment is None:
         raise HTTPException(status_code=404, detail="Failed to create appointment, pet not found or ownership mismatch")
    return created_appointment


@router.get("/pets/{pet_id}/appointments", response_model=List[schemas.Appointment])
def read_appointments_for_pet(
    pet_id: int,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Retrieve appointments for a specific pet owned by the current user.
    """
    # crud_appointment.get_appointments_by_pet handles ownership check
    appointments = crud_appointment.get_appointments_by_pet(db, pet_id=pet_id, owner_id=current_user.id, skip=skip, limit=limit)
    return appointments


@router.put("/appointments/{appointment_id}", response_model=schemas.Appointment)
def update_user_appointment(
    appointment_id: int,
    appointment_update: schemas.AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Update an appointment. Ensures the appointment belongs to a pet owned by the user.
    """
    db_appointment = crud_appointment.update_appointment(
        db,
        appointment_id=appointment_id,
        appointment_update=appointment_update,
        owner_id=current_user.id
    )
    if db_appointment is None:
        raise HTTPException(status_code=404, detail="Appointment not found or user does not have permission")
    return db_appointment


@router.delete("/appointments/{appointment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Delete an appointment. Ensures the appointment belongs to a pet owned by the user.
    """
    deleted_appointment = crud_appointment.delete_appointment(db, appointment_id=appointment_id, owner_id=current_user.id)
    if deleted_appointment is None:
        raise HTTPException(status_code=404, detail="Appointment not found or user does not have permission")
    return None


@router.get("/appointments/reminders", response_model=List[schemas.Appointment])
def get_upcoming_reminders(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Get upcoming appointments (within the next day) for the user's pets
    that haven't had a reminder sent yet.
    (Note: Actual sending of reminders would require a background task runner)
    """
    reminders = crud_appointment.get_due_reminders(db, owner_id=current_user.id)
    return reminders

# Future enhancement: Calendar integration (requires external service like Google Calendar API)
