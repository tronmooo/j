from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.database.session import Base
import datetime

class Meal(Base):
    __tablename__ = "meals"

    id = Column(Integer, primary_key=True, index=True)
    food_item = Column(String, nullable=False)
    calories = Column(Float, nullable=True) # Or Integer?
    portion_size = Column(String, nullable=True) # e.g., "1 cup", "100g"
    timestamp = Column(DateTime, default=datetime.datetime.utcnow, nullable=False)
    scheduled = Column(Boolean, default=False) # For future feeding reminders
    pet_id = Column(Integer, ForeignKey("pets.id"), nullable=False)

    pet = relationship("Pet", back_populates="meals")
