document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const scoreP1Display = document.getElementById('score-p1');
    const scoreP2Display = document.getElementById('score-p2');
    const panelP1 = document.getElementById('panel-p1');
    const panelP2 = document.getElementById('panel-p2');
    
    const btnAbandonar = document.getElementById('btn-abandonar');
    const victoryScreen = document.getElementById('victory-screen');
    const btnVolver = document.getElementById('btn-volver');

    let deck = MemoramaCore.getShuffledDeck();
    let flippedCards = [];
    let isLocked = false; 
    let isGameEnded = false; 
    const totalPairs = 16; 

    let currentTurn = 1; // 1 = Local (Registrado), 2 = Invitado
    let scoreP1 = 0;
    let scoreP2 = 0;
    let matchedPairs = 0;

    deck.forEach((color) => {
        const card = MemoramaCore.createCard(color, flipCard);
        board.appendChild(card);
    });

    function flipCard() {
        if (isLocked || isGameEnded) return;
        if (this.classList.contains('flipped')) return; 

        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        isLocked = true; 
        const [card1, card2] = flippedCards;

        if (card1.dataset.color === card2.dataset.color) {
            if (currentTurn === 1) {
                scoreP1++;
                scoreP1Display.textContent = scoreP1;
            } else {
                scoreP2++;
                scoreP2Display.textContent = scoreP2;
            }

            matchedPairs++;
            flippedCards = [];
            isLocked = false;
            

            if (matchedPairs === totalPairs) {
                endGame('completada'); 
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                
                currentTurn = currentTurn === 1 ? 2 : 1;
                updateTurnUI();
                
                isLocked = false;
            }, 1000);
        }
    }

    function updateTurnUI() {
        if (currentTurn === 1) {
            panelP1.style.borderBottom = "3px solid #89b4fa";
            panelP2.style.borderBottom = "3px solid transparent";
        } else {
            panelP1.style.borderBottom = "3px solid transparent";
            panelP2.style.borderBottom = "3px solid #a6e3a1";
        }
    }

    function endGame(estado) {
        if (isGameEnded) return;
        isGameEnded = true;

        let ganador = 'empate';
        if (scoreP1 > scoreP2) ganador = 'local';
        if (scoreP2 > scoreP1) ganador = 'invitado';

        const payload = {
            estado: estado,
            modo: 'versus',
            ganador: ganador
        };

        fetch('/api/guardar_resultado', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(response => {
            if (estado === 'completada') {
                document.getElementById('final-p1').textContent = scoreP1;
                document.getElementById('final-p2').textContent = scoreP2;
                
                const title = document.getElementById('winner-title');
                if (ganador === 'local') { 
                    title.textContent = "¡GANASTE!"; 
                    title.className = "text-blue"; 
                } else if (ganador === 'invitado') { 
                    title.textContent = "¡GANA EL INVITADO!"; 
                    title.className = "text-green"; 
                } else { 
                    title.textContent = "¡EMPATE!"; 
                    title.className = "text-purple"; 
                }

                victoryScreen.classList.remove('hidden');
            } else {
                window.location.replace('/perfil');
            }
        }).catch(err => console.error("Error al conectar con la API:", err));
    }

    btnAbandonar.addEventListener('click', () => {
        if (isGameEnded) return;
        if (confirm('¿Abandonar la partida? Se registrará en tu perfil, pero el invitado no se verá afectado.')) {
            btnAbandonar.disabled = true;
            endGame('abandonada');
        }
    });

    btnVolver.addEventListener('click', () => {
        window.location.replace('/perfil');
    });

    MemoramaCore.setupSecurity('/perfil');
});