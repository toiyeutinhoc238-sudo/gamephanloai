const items = [
    { text: "Con số '25°C' rời rạc", type: "data" },
    { text: "Nhiệt độ hôm nay là 25°C, rất nóng", type: "info" },
    { text: "Bản đồ vệ tinh khu vực Hà Nội", type: "data" },
    { text: "Đường từ nhà đến trường dài 2km", type: "info" },
    { text: "Dãy số '0912345678'", type: "data" },
    { text: "Số điện thoại của bác sĩ cấp cứu", type: "info" },
    { text: "Bảng điểm gồm 8.5, 9.0, 7.5", type: "data" },
    { text: "Dựa vào bảng điểm, An xếp loại Giỏi", type: "info" },
    { text: "Các nốt nhạc trên khuông nhạc", type: "data" },
    { text: "Giai điệu bài hát 'Hành khúc tới trường'", type: "info" },
    { text: "Tọa độ địa lý: 21.02 N, 105.85 E", type: "data" },
    { text: "Vị trí này nằm ở trung tâm Hà Nội", type: "info" },
    { text: "Dữ liệu cân nặng: 45kg, 52kg, 60kg", type: "data" },
    { text: "Cân nặng trung bình của lớp là 52kg", type: "info" },
    { text: "Tệp tin hình ảnh .jpg lưu trong máy", type: "data" }
];

let gameState = {
    score: 0,
    lives: 3,
    currentIndex: 0,
    deck: [],
    isAnimating: false
};

// Elements
const screens = {
    menu: document.getElementById('menu-screen'),
    instructions: document.getElementById('instructions-screen'),
    game: document.getElementById('game-screen'),
    overlay: document.getElementById('overlay')
};

const cardEl = document.getElementById('card');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const progressEl = document.getElementById('progress');
const finalScoreEl = document.getElementById('final-score');
const resultTitleEl = document.getElementById('result-title');

// Screen Management
function showScreen(screenId) {
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    if (screens[screenId]) {
        screens[screenId].classList.add('active');
    }
    // Overlay is special
    if (screenId !== 'overlay') {
        screens.overlay.style.display = 'none';
    }
}

function showMenu() {
    showScreen('menu');
}

function showInstructions() {
    showScreen('instructions');
}

function startGame() {
    gameState = {
        score: 0,
        lives: 3,
        currentIndex: 0,
        deck: [...items].sort(() => Math.random() - 0.5),
        isAnimating: false
    };
    
    showScreen('game');
    updateHUD();
    showNextCard();
}

function updateHUD() {
    scoreEl.textContent = gameState.score.toString().padStart(2, '0');
    livesEl.textContent = '❤️'.repeat(gameState.lives);
    progressEl.textContent = `${gameState.currentIndex + 1} / ${gameState.deck.length}`;
}

function showNextCard() {
    if (gameState.currentIndex >= gameState.deck.length) {
        endGame(true);
        return;
    }

    const currentItem = gameState.deck[gameState.currentIndex];
    cardEl.textContent = currentItem.text;
    cardEl.className = 'item-card card-enter';
    gameState.isAnimating = false;
}

function classify(choice) {
    if (gameState.isAnimating || gameState.lives <= 0) return;
    
    gameState.isAnimating = true;
    const currentItem = gameState.deck[gameState.currentIndex];
    const isCorrect = currentItem.type === choice;

    // Apply animation based on choice
    cardEl.classList.remove('card-enter');
    if (choice === 'data') {
        cardEl.classList.add('card-out-left');
    } else {
        cardEl.classList.add('card-out-right');
    }

    if (isCorrect) {
        gameState.score += 10;
    } else {
        gameState.lives--;
        document.body.style.animation = 'error-shake 0.3s';
        setTimeout(() => document.body.style.animation = '', 300);
    }

    updateHUD();

    setTimeout(() => {
        if (gameState.lives <= 0) {
            endGame(false);
        } else {
            gameState.currentIndex++;
            showNextCard();
        }
    }, 500);
}

function endGame(isWin) {
    screens.overlay.style.display = 'flex';
    finalScoreEl.textContent = gameState.score;
    
    if (isWin) {
        resultTitleEl.textContent = "XUẤT SẮC!";
        resultTitleEl.style.color = "var(--accent-green)";
    } else {
        resultTitleEl.textContent = "GAME OVER";
        resultTitleEl.style.color = "var(--accent-red)";
    }
}

// Initial state
window.onload = showMenu;
