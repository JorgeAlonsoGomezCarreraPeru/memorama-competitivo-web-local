"""Authentication routing module."""
from flask import Blueprint, render_template, request, redirect, url_for, session, flash
from backend.models import db, Usuario

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/')
def index():
    """Redirect to profile if logged in, else to login."""
    if 'usuario_id' in session:
        return redirect(url_for('auth.perfil'))
    return redirect(url_for('auth.login_register'))

@auth_bp.route('/auth', methods=['GET'])
def login_register():
    """Render the authentication page."""
    if 'usuario_id' in session:
        return redirect(url_for('auth.perfil'))
    return render_template('login_register.html')

@auth_bp.route('/registro', methods=['POST'])
def registro():
    """Process user registration."""
    alias = request.form.get('alias', '').strip()
    password = request.form.get('password', '').strip()

    if not alias or not password:
        flash('Por favor llena todos los campos.', 'error')
        return redirect(url_for('auth.login_register'))

    if Usuario.query.filter(Usuario.alias.ilike(alias)).first():
        flash(f'¡Acción denegada! El alias "{alias}" ya existe.', 'error')
        return redirect(url_for('auth.login_register'))

    try:
        nuevo_usuario = Usuario(alias=alias)
        nuevo_usuario.set_password(password)
        db.session.add(nuevo_usuario)
        db.session.commit()
        flash('¡Registro exitoso! Ahora inicia sesión.', 'exito')
    except Exception:
        db.session.rollback()
        flash('Error en base de datos.', 'error')

    return redirect(url_for('auth.login_register'))

@auth_bp.route('/login', methods=['POST'])
def login():
    """Process user login."""
    alias = request.form.get('alias', '').strip()
    password = request.form.get('password', '').strip()
    usuario = Usuario.query.filter(Usuario.alias.ilike(alias)).first()

    if usuario and usuario.check_password(password):
        session['usuario_id'] = usuario.id
        session['usuario_alias'] = usuario.alias
        return redirect(url_for('auth.perfil'))
    
    flash('Alias o contraseña incorrectos.', 'error')
    return redirect(url_for('auth.login_register'))

@auth_bp.route('/logout')
def logout():
    """Clear session and logout."""
    session.clear()
    return redirect(url_for('auth.login_register'))

@auth_bp.route('/perfil')
def perfil():
    """Render user profile dashboard."""
    if 'usuario_id' not in session:
        return redirect(url_for('auth.login_register'))
    usuario = Usuario.query.get(session['usuario_id'])
    return render_template('profile.html', usuario=usuario)