from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.session import Base
import datetime

class LostPet(Base):
    __tablename__ = "lost_pets"

    id = Column(Integer, primary_key=True, index=True)
    pet_name = Column(String, index=True, nullable=False)
    description = Column(String, nullable=False)
    last_seen_location = Column(String, nullable=False)
    contact_info = Column(String, nullable=False)
    amber_alert = Column(Boolean, default=False)
    reported_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    pet_id = Column(Integer, ForeignKey("pets.id"), nullable=True) # Nullable if the pet is not registered in the app

    owner = relationship("User", back_populates="lost_pets")
    pet = relationship("Pet", back_populates="lost_pet_reports")
