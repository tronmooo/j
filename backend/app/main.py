from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

# Import database components
from app.database.session import engine, Base
# Import all models to ensure they are registered with Base for table creation
from app.models import user, pet, nutrition, appointment, forum, lost_pet

# Import API routers
from app.routes import auth, pets, nutrition as nutrition_routes, appointments as appointment_routes, forum as forum_routes, lost_pets
from app.routes import service_providers, maps, products, profile

# Create database tables
# NOTE: In a production environment, you should use migrations (e.g., Alembic)
# to manage database schema changes instead of create_all.
# Base.metadata.create_all(bind=engine) # Uncomment this line to create tables on startup

app = FastAPI(
    title="Happy Tail Reminders API",
    description="API for managing pet reminders, nutrition, appointments, and community.",
    version="0.1.0",
    docs_url="/api/docs",  # Standard OpenAPI docs
    redoc_url="/api/redoc", # Alternative ReDoc documentation
    openapi_url="/api/openapi.json" # OpenAPI schema location
)

# Configure CORS
origins = [
    "http://localhost",
    "http://localhost:3000", # Default React dev port
    "http://localhost:5173", # Default Vite dev port
    "http://localhost:8080", # Common alternative port
    # Add any other origins (like your deployed frontend URL) here
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"], # Allows all headers
)

# Include routers with API prefix
api_prefix = "/api/v1" # Adding a versioned API prefix
app.include_router(auth.router, prefix=f"{api_prefix}/auth", tags=["Authentication"])
app.include_router(pets.router, prefix=f"{api_prefix}/pets", tags=["Pets"])
app.include_router(nutrition_routes.router, prefix=f"{api_prefix}/nutrition", tags=["Nutrition"])
app.include_router(appointment_routes.router, prefix=f"{api_prefix}/appointments", tags=["Appointments"])
app.include_router(forum_routes.router, prefix=f"{api_prefix}/forum", tags=["Forum"])
app.include_router(service_providers.router, prefix=f"{api_prefix}/service-providers", tags=["Service Providers"])
app.include_router(maps.router, prefix=f"{api_prefix}/maps", tags=["Maps / Vets"])
app.include_router(products.router, prefix=f"{api_prefix}/products", tags=["Products / Food"])
app.include_router(profile.router, prefix=f"{api_prefix}/profile", tags=["Profile/User"])
app.include_router(lost_pets.router, prefix=f"{api_prefix}/lost-pets", tags=["Lost Pets"])

app.mount("/static", StaticFiles(directory="app/static"), name="static")

# Root endpoint (outside the main API prefix for a simple health check/welcome)
@app.get("/")
def read_root():
    return {"message": "Welcome to the Happy Tail Reminders API! Docs at /api/docs"}

# --- Database Table Creation ---
# Function to create tables (optional, consider migrations)
def create_db_and_tables():
    try:
        print("Attempting to create database tables...")
        Base.metadata.create_all(bind=engine)
        print("Database tables checked/created successfully.")
    except Exception as e:
        print(f"Error creating database tables: {e}")

# Uncomment the line below if you want tables created on startup (dev only)
create_db_and_tables()