"""Configuration settings for the Flask application."""
import os
from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)


load_dotenv(os.path.join(PROJECT_ROOT, '.env'))

class Config:
    """Base configuration class."""
    SECRET_KEY = os.environ.get('SECRET_KEY')
    
    if not SECRET_KEY:
        raise ValueError("¡Peligro! No se encontró SECRET_KEY en el archivo .env")

    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(PROJECT_ROOT, 'memorama.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    TEMPLATE_FOLDER = os.path.join(PROJECT_ROOT, 'frontend', 'templates')
    STATIC_FOLDER = os.path.join(PROJECT_ROOT, 'frontend', 'static')