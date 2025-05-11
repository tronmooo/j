# Make schemas easily importable
from .token import Token, TokenData
from .user import User, UserCreate, UserBase
from .pet import Pet, PetCreate, PetUpdate, PetBase
from .nutrition import Meal, MealCreate, MealUpdate, MealBase
from .appointment import Appointment, AppointmentCreate, AppointmentUpdate, AppointmentBase
from .forum import (
    ForumPost, ForumPostCreate, ForumPostUpdate, 
    ForumComment, ForumCommentCreate, ForumCommentUpdate
)
# Add service provider schemas
from .service_provider import ServiceProvider, ServiceProviderCreate, ServiceProviderUpdate