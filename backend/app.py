"""Application factory module for Memorama.

Initializes the Flask app, configures the database, and registers blueprints.
"""
from flask import Flask
from backend.config import Config
from backend.models import db

def create_app(config_class=Config):
    """Create and configure an instance of the Flask application.

    Args:
        config_class (class): The configuration class to use.

    Returns:
        Flask: The initialized Flask application instance.
    """
    app = Flask(
        __name__,
        template_folder=config_class.TEMPLATE_FOLDER,
        static_folder=config_class.STATIC_FOLDER
    )
    app.config.from_object(config_class)

    db.init_app(app)

    # Registro de Controladores (Blueprints)
    from backend.routes.auth import auth_bp
    from backend.routes.game import game_bp
    from backend.routes.api import api_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(game_bp)
    app.register_blueprint(api_bp)

    with app.app_context():
        db.create_all()

    return app