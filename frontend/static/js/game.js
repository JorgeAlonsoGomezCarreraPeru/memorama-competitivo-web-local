document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const timerDisplay = document.getElementById('timer');
    const movesDisplay = document.getElementById('moves');
    const btnAbandonar = document.getElementById('btn-abandonar');
    const victoryScreen = document.getElementById('victory-screen');
    const btnVolver = document.getElementById('btn-volver');
    
    let deck = MemoramaCore.getShuffledDeck();
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let timer = 0.0;
    let timerInterval;
    let isLocked = false; 
    let isGameEnded = false; 
    const totalPairs = 16; 

    // Iniciar el cronómetro
    timerInterval = setInterval(() => {
        timer += 0.1;
        timerDisplay.textContent = timer.toFixed(1) + 's';
    }, 100);

    // Renderizar la baraja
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

            matchedPairs++;
            flippedCards = [];
            isLocked = false;
            
            if (matchedPairs === totalPairs) {
                endGame('completada'); 
            }
        } else {

            moves++;
            movesDisplay.textContent = moves;
            
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                isLocked = false;
            }, 800);
        }
    }

    function endGame(estado) {
        if (isGameEnded) return; 
        isGameEnded = true; 
        clearInterval(timerInterval); 
        
        const payload = {
            estado: estado,
            modo: 'solitario',
            tiempo: parseFloat(timer.toFixed(1)),
            turnos: moves
        };

        // Guardar resultado en la base de datos
        fetch('/api/guardar_resultado', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(response => {
            if (estado === 'completada') {
                document.getElementById('final-time').textContent = timer.toFixed(1);
                document.getElementById('final-moves').textContent = moves;
                victoryScreen.classList.remove('hidden'); // Mostrar bloque de resultados
            } else {
                window.location.replace('/perfil');
            }
        }).catch(err => console.error("Error al conectar con la API:", err));
    }

    btnAbandonar.addEventListener('click', () => {
        if (isGameEnded) return;
        if (confirm('¿Estás seguro de abandonar? Esto sumará una penalización.')) {
            btnAbandonar.disabled = true; 
            endGame('abandonada');
        }
    });

    btnVolver.addEventListener('click', () => {
        window.location.replace('/perfil');
    });

    // Cargar seguridad de historial
    MemoramaCore.setupSecurity('/perfil');
});