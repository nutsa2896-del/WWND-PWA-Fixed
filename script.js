let selectedCount = 2;

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function showHome() {
    showScreen('home-screen');
    resetYesNo();
    resetMultiple();
}

function showYesNo() {
    showScreen('yesno-screen');
    resetYesNo();
}

function showMultiple() {
    showScreen('multiple-screen');
    // ALWAYS show hearts first when entering Multiple Options
    showHearts();
}

function showHearts() {
    // Show heart selection, hide game screen
    document.getElementById('heart-selection').style.display = 'block';
    document.getElementById('multiple-game').style.display = 'none';
    resetMultiple();
}

// Yes/No functionality - matches iPhone app exactly
function resetYesNo() {
    const screen = document.getElementById('yesno-screen');
    const circle = document.getElementById('yesno-circle');
    const text = document.getElementById('yesno-text');
    const result = document.getElementById('yesno-result');
    const header = document.getElementById('yesno-header');
    
    screen.className = 'screen active';
    circle.className = 'yesno-btn';
    text.textContent = 'Tap to decide';
    result.textContent = '';
    header.style.display = 'block';
    
    // Show question mark
    document.querySelector('.question-mark').style.display = 'block';
}

function spinYesNo() {
    const circle = document.getElementById('yesno-circle');
    const text = document.getElementById('yesno-text');
    const result = document.getElementById('yesno-result');
    const screen = document.getElementById('yesno-screen');
    const header = document.getElementById('yesno-header');
    
    // Hide question mark and header when showing result
    document.querySelector('.question-mark').style.display = 'none';
    header.style.display = 'none';
    
    // Start spinning
    circle.classList.add('spinning');
    text.textContent = '🔄';
    
    setTimeout(() => {
        const isYes = Math.random() < 0.5;
        const resultText = isYes ? 'YES' : 'NO';
        
        // Stop spinning
        circle.classList.remove('spinning');
        
        // Show result
        text.textContent = resultText;
        result.textContent = isYes ? 
            "This is gonna be legen.. wait for it dary!!!" : 
            "I dont think so !!!";
        
        // Apply result styling and background
        if (isYes) {
            circle.classList.add('result-yes');
            screen.classList.add('result-yes');
        } else {
            circle.classList.add('result-no');
            screen.classList.add('result-no');
        }
    }, 400);
}

// Multiple Options functionality - matches iPhone app exactly
function selectOption(count) {
    selectedCount = count;
    document.getElementById('options-title').textContent = `Options: 1 to ${count}`;
    
    // Hide hearts, show game screen
    document.getElementById('heart-selection').style.display = 'none';
    document.getElementById('multiple-game').style.display = 'block';
    resetMultipleCircle();
}

function resetMultiple() {
    const screen = document.getElementById('multiple-screen');
    screen.className = 'screen active';
    screen.style.backgroundImage = '';
    resetMultipleCircle();
}

function resetMultipleCircle() {
    const circle = document.getElementById('multiple-circle');
    const text = document.getElementById('multiple-text');
    
    if (circle) {
        circle.className = 'multiple-btn';
        text.textContent = 'Tap to choose';
    }
}

function spinMultiple() {
    const circle = document.getElementById('multiple-circle');
    const text = document.getElementById('multiple-text');
    const screen = document.getElementById('multiple-screen');
    
    // Start spinning
    circle.classList.add('spinning');
    text.textContent = '🔄';
    
    setTimeout(() => {
        const randomNum = Math.floor(Math.random() * selectedCount) + 1;
        
        // Stop spinning
        circle.classList.remove('spinning');
        
        // Show result
        text.textContent = randomNum.toString();
        
        // Show background image
        screen.style.backgroundImage = `url('option${randomNum}.png')`;
        screen.classList.add('has-result');
    }, 800);
}

// Prevent zoom on double tap (iOS behavior)
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    showHome();
});
