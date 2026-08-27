"""API routing module for saving game results."""
from flask import Blueprint, request, jsonify, session
from backend.models import db, Usuario

api_bp = Blueprint('api', __name__)

@api_bp.route('/api/guardar_resultado', methods=['POST'])
def guardar_resultado():
    """Save game results to the database."""
    if 'usuario_id' not in session:
        return jsonify({'status': 'error', 'message': 'No autenticado'}), 401

    datos = request.json
    usuario = Usuario.query.get(session['usuario_id'])
    estado = datos.get('estado')
    modo = datos.get('modo', 'solitario')
    
    if estado == 'abandonada':
        usuario.abandonos += 1
    elif estado == 'completada':
        if modo == 'solitario':
            tiempo = float(datos.get('tiempo', 0))
            turnos = int(datos.get('turnos', 0))
            usuario.partidas_ganadas_solitario += 1
            if usuario.mejor_tiempo_historico == 0.0 or tiempo < usuario.mejor_tiempo_historico:
                usuario.mejor_tiempo_historico = tiempo
            if usuario.menor_cantidad_turnos == 0 or turnos < usuario.menor_cantidad_turnos:
                usuario.menor_cantidad_turnos = turnos
        elif modo == 'versus':
            ganador = datos.get('ganador')
            if ganador == 'local':
                usuario.partidas_ganadas_versus += 1
            elif ganador == 'invitado':
                usuario.partidas_perdidas_versus += 1 

    db.session.commit()
    return jsonify({'status': 'success'})