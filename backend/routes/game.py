"""Game routing module."""
from flask import Blueprint, render_template, session, redirect, url_for

game_bp = Blueprint('game', __name__)

@game_bp.route('/jugar/solitario')
def jugar_solitario():
    """Render the solo game view."""
    if 'usuario_id' not in session:
        return redirect(url_for('auth.login_register'))
    return render_template('game.html', alias=session['usuario_alias'])

@game_bp.route('/jugar/versus')
def jugar_versus():
    """Render the versus game view."""
    if 'usuario_id' not in session:
        return redirect(url_for('auth.login_register'))
    return render_template('game_versus.html', alias=session['usuario_alias'])