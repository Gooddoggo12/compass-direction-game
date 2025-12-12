// 32 Compass Directions (Boxing the Compass)
const COMPASS_DIRECTIONS = [
    'N', 'NbE', 'NNE', 'NEbN', 'NE', 'NEbE', 'ENE', 'EbN',
    'E', 'EbS', 'ESE', 'SEbE', 'SE', 'SEbS', 'SSE', 'SbE',
    'S', 'SbW', 'SSW', 'SWbS', 'SW', 'SWbW', 'WSW', 'WbS',
    'W', 'WbN', 'WNW', 'NWbW', 'NW', 'NWbN', 'NNW', 'NbW'
];

class CompassGame {
    constructor() {
        // Game state
        this.numPlayers = 1; // Will be set by selection
        this.currentPlayer = 1;
        this.scores = { 1: 0, 2: 0 };
        this.targetDirection = null;
        this.directionButtons = [];
        this.revealedDirections = new Set();
        this.gameActive = false;
        this.timer = null;
        this.timeElapsed = 0.0;
        this.startTime = null;
        this.currentRound = 1;
        this.maxRounds = 10;
        this.gameOver = false;
        
        // UI elements
        this.playerSelectionScreen = document.getElementById('playerSelectionScreen');
        this.gameContainer = document.getElementById('gameContainer');
        this.compassCircle = document.getElementById('compassCircle');
        this.targetTextEl = document.getElementById('targetText');
        this.timerEl = document.getElementById('timer');
        this.timeElapsedEl = document.getElementById('timeElapsed');
        this.pointsAvailableEl = document.getElementById('pointsAvailable');
        this.roundNumberEl = document.getElementById('roundNumber');
        this.score1El = document.getElementById('score1');
        this.score2El = document.getElementById('score2');
        this.turn1El = document.getElementById('turn1');
        this.turn2El = document.getElementById('turn2');
        this.player1El = document.getElementById('player1');
        this.player2El = document.getElementById('player2');
        
        this.setupPlayerSelection();
    }
    
    setupPlayerSelection() {
        const selectionButtons = document.querySelectorAll('.selection-btn');
        selectionButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.numPlayers = parseInt(btn.dataset.players);
                this.startGame();
            });
        });
    }
    
    startGame() {
        // Hide selection screen, show game
        this.playerSelectionScreen.style.display = 'none';
        this.gameContainer.style.display = 'block';
        
        // Hide player 2 if 1 player mode
        if (this.numPlayers === 1) {
            this.player2El.style.display = 'none';
        } else {
            this.player2El.style.display = 'block';
        }
        
        this.init();
    }
    
    init() {
        this.createCompass();
        this.setupEventListeners();
        this.startNewRound();
        this.updatePlayerUI();
        this.updateScores();
    }
    
    createCompass() {
        const radius = 45; // percentage from center
        const angleStep = (Math.PI * 2) / 32;
        
        // Clear existing buttons
        this.compassCircle.innerHTML = '';
        this.directionButtons = [];
        
        // Create direction buttons
        COMPASS_DIRECTIONS.forEach((direction, index) => {
            const angle = index * angleStep - Math.PI / 2; // Start from North
            
            // Calculate position
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            
            // Create button
            const button = document.createElement('div');
            button.className = 'direction-button hidden';
            button.textContent = '?';
            button.style.left = x + '%';
            button.style.top = y + '%';
            button.dataset.direction = direction;
            button.dataset.index = index;
            
            button.addEventListener('click', () => this.onDirectionClick(button));
            
            this.compassCircle.appendChild(button);
            this.directionButtons.push({
                element: button,
                direction: direction,
                index: index,
                revealed: false
            });
        });
        
        // Create North marker only (bigger)
        const northIndex = 0;
        const angle = northIndex * angleStep - Math.PI / 2;
        const x = 50 + Math.cos(angle) * (radius + 8);
        const y = 50 + Math.sin(angle) * (radius + 8);
        
        const marker = document.createElement('div');
        marker.className = 'cardinal-marker north-marker';
        marker.textContent = 'N';
        marker.style.left = x + '%';
        marker.style.top = y + '%';
        
        this.compassCircle.appendChild(marker);
    }
    
    setupEventListeners() {
        document.getElementById('newRoundBtn').addEventListener('click', () => {
            this.startNewRound();
        });
        
        document.getElementById('resetGameBtn').addEventListener('click', () => {
            this.resetGame();
        });
    }
    
    onDirectionClick(button) {
        if (!this.gameActive || this.gameOver) return;
        
        const direction = button.dataset.direction;
        const directionObj = this.directionButtons.find(obj => obj.direction === direction);
        
        if (!directionObj || directionObj.revealed) return;
        
        this.revealDirection(directionObj);
    }
    
    calculatePoints(timeInSeconds) {
        // Scoring system:
        // Start with 600 points, subtract 30 points per second
        // Points = 600 - (time * 30)
        // This means points reach 0 after 20 seconds
        const points = 600 - (timeInSeconds * 30);
        return Math.max(0, Math.round(points)); // Don't go negative
    }
    
    revealDirection(directionObj) {
        if (!this.gameActive || directionObj.revealed || this.gameOver) return;
        
        // Stop timer
        this.gameActive = false;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        directionObj.revealed = true;
        this.revealedDirections.add(directionObj.direction);
        
        const button = directionObj.element;
        button.classList.remove('hidden');
        button.textContent = directionObj.direction;
        button.classList.add('revealed');
        
        // Check if correct
        const isCorrect = directionObj.direction === this.targetDirection;
        const timeInSeconds = this.timeElapsed;
        const points = this.calculatePoints(timeInSeconds);
        
        if (isCorrect) {
            // Correct answer animation
            button.classList.add('correct');
            
            this.scores[this.currentPlayer] += points;
            this.updateScores();
            
            // Show success message
            const pointsText = points >= 0 ? `+${points}` : `${points}`;
            this.showMessage(`Correct! ${pointsText} points`, 'success');
            
            // Move to next round or switch player
            setTimeout(() => {
                button.classList.remove('correct');
                this.nextTurn();
            }, 1500);
        } else {
            // Incorrect answer animation
            button.classList.add('incorrect');
            
            this.showMessage('Wrong! Try again.', 'error');
            
            // Switch player or next round
            setTimeout(() => {
                button.classList.remove('incorrect');
                this.nextTurn();
            }, 1500);
        }
    }
    
    nextTurn() {
        // Check if we should switch players or move to next round
        if (this.numPlayers === 2 && this.currentPlayer === 1) {
            // First player's turn is done, switch to player 2
            this.switchPlayer();
            this.startNewRound();
        } else {
            // Both players have gone (or 1 player mode), move to next round
            this.currentRound++;
            this.updateRoundDisplay();
            
            if (this.currentRound > this.maxRounds) {
                this.endGame();
            } else {
                if (this.numPlayers === 2) {
                    // Reset to player 1 for new round
                    this.currentPlayer = 1;
                    this.updatePlayerUI();
                }
                this.startNewRound();
            }
        }
    }
    
    startNewRound() {
        // Stop any existing timer
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        // Reset revealed directions
        this.revealedDirections.clear();
        this.directionButtons.forEach(obj => {
            obj.revealed = false;
            const button = obj.element;
            button.classList.remove('revealed', 'correct', 'incorrect');
            button.classList.add('hidden');
            button.textContent = '?';
        });
        
        // Pick random target direction
        this.targetDirection = COMPASS_DIRECTIONS[
            Math.floor(Math.random() * COMPASS_DIRECTIONS.length)
        ];
        this.targetTextEl.textContent = this.targetDirection;
        
        // Reset timer (count up)
        this.timeElapsed = 0.0;
        this.timeElapsedEl.textContent = this.timeElapsed.toFixed(1);
        this.pointsAvailableEl.textContent = 600;
        this.timerEl.classList.remove('warning');
        this.startTime = Date.now();
        this.gameActive = true;
        
        // Start timer
        this.startTimer();
    }
    
    startTimer() {
        if (this.timer) clearInterval(this.timer);
        
        this.timer = setInterval(() => {
            if (!this.gameActive) return;
            
            this.timeElapsed = (Date.now() - this.startTime) / 1000;
            this.timeElapsedEl.textContent = this.timeElapsed.toFixed(1);
            
            // Update available points (600 - 30 points per second)
            const availablePoints = this.calculatePoints(this.timeElapsed);
            this.pointsAvailableEl.textContent = availablePoints;
            
            // Add warning color when points get low (below 300)
            if (availablePoints < 300) {
                this.timerEl.classList.add('warning');
            } else {
                this.timerEl.classList.remove('warning');
            }
        }, 100);
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        this.updatePlayerUI();
    }
    
    updatePlayerUI() {
        if (this.currentPlayer === 1) {
            this.player1El.classList.add('active');
            this.player2El.classList.remove('active');
            this.turn1El.textContent = 'Your Turn!';
            this.turn2El.textContent = '';
        } else {
            this.player2El.classList.add('active');
            this.player1El.classList.remove('active');
            this.turn2El.textContent = 'Your Turn!';
            this.turn1El.textContent = '';
        }
    }
    
    updateScores() {
        this.score1El.textContent = this.scores[1];
        if (this.numPlayers === 2) {
            this.score2El.textContent = this.scores[2];
        }
    }
    
    updateRoundDisplay() {
        this.roundNumberEl.textContent = this.currentRound;
    }
    
    showMessage(text, type) {
        // Remove any existing message
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 1500);
    }
    
    endGame() {
        this.gameActive = false;
        this.gameOver = true;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        let winnerText = '';
        if (this.numPlayers === 1) {
            winnerText = `Game Over! Final Score: ${this.scores[1]} points`;
        } else {
            if (this.scores[1] > this.scores[2]) {
                winnerText = `Game Over! Player 1 wins with ${this.scores[1]} points!`;
            } else if (this.scores[2] > this.scores[1]) {
                winnerText = `Game Over! Player 2 wins with ${this.scores[2]} points!`;
            } else {
                winnerText = `Game Over! It's a tie! Both players scored ${this.scores[1]} points!`;
            }
        }
        
        this.showMessage(winnerText, 'success');
        
        // Show reset option after a delay
        setTimeout(() => {
            if (confirm(winnerText + '\n\nWould you like to play again?')) {
                this.resetGame();
            }
        }, 2000);
    }
    
    resetGame() {
        this.scores = { 1: 0, 2: 0 };
        this.currentPlayer = 1;
        this.currentRound = 1;
        this.gameOver = false;
        this.updateScores();
        this.updatePlayerUI();
        this.updateRoundDisplay();
        this.startNewRound();
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new CompassGame();
});
