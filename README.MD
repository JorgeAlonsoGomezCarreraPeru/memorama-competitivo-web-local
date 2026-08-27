# 🧠 Sistema Web de Memorama Competitivo Local

Sistema web privado diseñado bajo el patrón MVC para la gestión de usuarios, administración de partidas en modo solitario (control automático de cronómetro/turnos) y partidas multijugador locales (Versus 1 vs 1) con registro de estadísticas históricas.

## 🚀 Tecnologías Utilizadas

* **Backend:** Python, Flask, Flask-SQLAlchemy, Werkzeug, python-dotenv
* **Base de Datos:** SQLite (ORM)
* **Frontend:** HTML5 (Plantillas Jinja2), CSS3 (Glassmorphism, Flexbox/Grid), Vanilla JavaScript (ES6+)
* **Arquitectura:** MVC (Modelo-Vista-Controlador) mediante Blueprints
---
![Pantalla de inicio de Memorama](imagen.jpg)

## 🗄️ Estructura de la Base de Datos

A continuación se muestra el esquema de la entidad principal del sistema para el registro de métricas competitivas:

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | Integer | Identificador único (Clave Primaria, Autoincremental) |
| `alias` | String(50) | Nombre de usuario único para autenticación en el sistema |
| `password_hash` | String(255) | Contraseña cifrada |
| `partidas_ganadas_solitario` | Integer | Total de partidas completadas en modo solitario |
| `partidas_ganadas_versus` | Integer | Total de victorias en modo multijugador local |
| `partidas_perdidas_versus` | Integer | Total de derrotas en modo multijugador local |
| `mejor_tiempo_historico` | Float | Récord de menor tiempo registrado en solitario (segundos) |
| `menor_cantidad_turnos` | Integer | Récord de eficiencia de movimientos en solitario |
| `abandonos` | Integer | Registro de penalizaciones por partidas abandonadas |

---

## ⚙️ Ejecución en Entorno Local (Desde Cero)

Para desplegar y ejecutar este proyecto en una máquina local por primera vez, asegúrate de tener Python 3.x instalado y sigue esta guía paso a paso:

**1. Clonar el repositorio y acceder al directorio**
```bash
git clone <url-del-repositorio>
cd memorama_web
```

**2. Crear el Entorno Virtual**
Es fundamental aislar las dependencias del proyecto del sistema operativo.
* En **Windows** (PowerShell):
  ```bash
  python -m venv venv
  ```
* En **macOS / Linux**:
  ```bash
  python3 -m venv venv
  ```

**3. Activar el Entorno Virtual**
* En **Windows**: `.\venv\Scripts\activate`
* En **macOS / Linux**: `source venv/bin/activate`

**4. Instalar las Dependencias**
El proyecto requiere Flask, SQLAlchemy para la base de datos y Dotenv para las variables de entorno.
```bash
pip install Flask Flask-SQLAlchemy Werkzeug python-dotenv
```

**5. Configurar Variables de Entorno (Crítico)**
Por seguridad, las claves del sistema no están en el repositorio. Debes crear un archivo llamado `.env` en la raíz del proyecto y agregar lo siguiente:
```env
SECRET_KEY=********************
FLASK_ENV=********
PORT=******
```

**6. Inicializar el Servidor**
Al ejecutar el sistema por primera vez, el ORM detectará la ausencia de la base de datos y generará automáticamente el archivo `memorama.db` con las tablas estructuradas.
```bash
python run.py
```

**7. Acceder a la Interfaz**
Abre tu navegador web e ingresa a `http://127.0.0.1:5000`. Podrás crear tu primer usuario en el panel derecho e iniciar sesión inmediatamente.
