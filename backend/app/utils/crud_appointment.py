from sqlalchemy.orm import Session
from app import models, schemas
import datetime

def get_appointment(db: Session, appointment_id: int, owner_id: int):
    # Join Pet to check owner_id
    return db.query(models.Appointment).join(models.Pet).filter(
        models.Appointment.id == appointment_id, models.Pet.owner_id == owner_id
    ).first()

def get_appointments_by_pet(db: Session, pet_id: int, owner_id: int, skip: int = 0, limit: int = 100):
    # Ensure pet belongs to owner
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id, models.Pet.owner_id == owner_id).first()
    if not pet:
        return []
    return db.query(models.Appointment).filter(models.Appointment.pet_id == pet_id).order_by(models.Appointment.date.asc()).offset(skip).limit(limit).all()

def create_appointment(db: Session, appointment: schemas.AppointmentCreate, owner_id: int):
    # Ensure pet belongs to owner
    pet = db.query(models.Pet).filter(models.Pet.id == appointment.pet_id, models.Pet.owner_id == owner_id).first()
    if not pet:
        return None
    db_appointment = models.Appointment(**appointment.model_dump(exclude={'pet_id'}), pet_id=appointment.pet_id)
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

def update_appointment(db: Session, appointment_id: int, appointment_update: schemas.AppointmentUpdate, owner_id: int):
    db_appointment = get_appointment(db, appointment_id=appointment_id, owner_id=owner_id)
    if db_appointment:
        update_data = appointment_update.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_appointment, key, value)
        db.commit()
        db.refresh(db_appointment)
    return db_appointment

def delete_appointment(db: Session, appointment_id: int, owner_id: int):
    db_appointment = get_appointment(db, appointment_id=appointment_id, owner_id=owner_id)
    if db_appointment:
        db.delete(db_appointment)
        db.commit()
    return db_appointment

def get_due_reminders(db: Session, owner_id: int):
    # Get reminders for appointments within the next day for the owner's pets
    now = datetime.datetime.utcnow()
    one_day_later = now + datetime.timedelta(days=1)
    return db.query(models.Appointment).join(models.Pet).filter(
        models.Pet.owner_id == owner_id,
        models.Appointment.date >= now,
        models.Appointment.date <= one_day_later,
        models.Appointment.reminder_sent == False
    ).order_by(models.Appointment.date.asc()).all()
