
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()


class Usuario(db.Model):
    """Represents a user in the system and their game statistics.

    Attributes:
        id (int): Unique identifier for the user.
        alias (str): Unique username for authentication and display.
        password_hash (str): Securely hashed password.
        partidas_ganadas_solitario (int): Total wins in solitary mode.
        partidas_ganadas_versus (int): Total wins in versus mode.
        partidas_perdidas_versus (int): Total losses in versus mode.
        mejor_tiempo_historico (float): Best time recorded in solitary.
        menor_cantidad_turnos (int): Fewest turns used to win in solitary.
        abandonos (int): Number of abandoned games.
    """

    __tablename__ = 'usuarios'

    id = db.Column(db.Integer, primary_key=True)
    alias = db.Column(db.String(50), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    partidas_ganadas_solitario = db.Column(db.Integer, default=0)
    partidas_ganadas_versus = db.Column(db.Integer, default=0)
    partidas_perdidas_versus = db.Column(db.Integer, default=0)
    mejor_tiempo_historico = db.Column(db.Float, default=0.0)
    menor_cantidad_turnos = db.Column(db.Integer, default=0)
    abandonos = db.Column(db.Integer, default=0)

    def set_password(self, password):
        """Hash the provided password and store it.

        Args:
            password (str): The plain text password to hash.
        """
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        """Verify if the provided password matches the hash.

        Args:
            password (str): The plain text password to check.

        Returns:
            bool: True if the password is correct, False otherwise.
        """
        return check_password_hash(self.password_hash, password)