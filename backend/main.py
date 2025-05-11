import uvicorn
import os
from dotenv import load_dotenv

if __name__ == "__main__":
    load_dotenv() # Load environment variables from .env file
    # Explicitly load from backend/.env if needed, though dotenv usually finds it
    # load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '.env'))

    port = int(os.getenv("PORT", 8000)) # Default to 8000 if not specified
    host = os.getenv("HOST", "127.0.0.1") # Default to localhost for security
    reload = os.getenv("ENVIRONMENT", "development").lower() == "development" # Enable reload only in development

    print(f"Starting server on {host}:{port} | Reload: {reload}")
    uvicorn.run(
        "app.main:app", # Points to the 'app' instance in 'app/main.py'
        host=host,
        port=port,
        reload=reload, # Automatically reload server on code changes if reload is True
        reload_dirs=["app"], # Watch the 'app' directory for changes
        log_level="info" # Set log level
    )
