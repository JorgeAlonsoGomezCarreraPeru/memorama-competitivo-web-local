/**
 * MemoramaCore
 * Maneja la lógica común de la baraja y elementos del DOM.
 */
const MemoramaCore = {
    baseColors: ['white', 'black', 'red', 'green', 'blue', 'cyan', 'yellow', 'magenta'],
    
    getShuffledDeck: function() {
        let deck = [...this.baseColors, ...this.baseColors, ...this.baseColors, ...this.baseColors];
        return deck.sort(() => Math.random() - 0.5);
    },
    
    createCard: function(color, onFlipCallback) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.color = color;
        
        const cardInner = document.createElement('div');
        cardInner.classList.add('card-inner');

        const cardFront = document.createElement('div');
        cardFront.classList.add('card-front');

        const cardBack = document.createElement('div');
        cardBack.classList.add('card-back');
        cardBack.style.backgroundColor = color; 

        cardInner.appendChild(cardFront);
        cardInner.appendChild(cardBack);
        card.appendChild(cardInner);
        
        card.addEventListener('click', onFlipCallback);
        return card;
    },

    setupSecurity: function(fallbackUrl) {
        window.history.pushState(null, null, window.location.href);
        window.addEventListener('popstate', () => window.location.replace(fallbackUrl));
        window.addEventListener('pageshow', (e) => {
            if (e.persisted) window.location.replace(fallbackUrl);
        });
    }
};