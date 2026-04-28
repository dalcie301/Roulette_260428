const wheel = document.getElementById('roulette-wheel');
const spinButton = document.getElementById('spin-button');
const modal = document.getElementById('result-modal');
const closeButton = document.getElementById('close-button');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');

let currentRotation = 0;
let isSpinning = false;

const items = [
    "스타벅스 커피",
    "치킨 기프티콘",
    "꽝",
    "10% 할인쿠폰"
];

spinButton.addEventListener('click', () => {
    if (isSpinning) return;
    
    isSpinning = true;
    spinButton.disabled = true;
    
    // Choose a random item
    const targetIndex = Math.floor(Math.random() * 4);
    
    // Calculate the absolute degree to land on the target
    // targetIndex 0 -> 360
    // targetIndex 1 -> 270
    // targetIndex 2 -> 180
    // targetIndex 3 -> 90
    const absoluteTarget = 360 - (targetIndex * 90);
    
    // Add a random offset within the segment (-35 to 35 degrees to be safe)
    const offset = Math.floor(Math.random() * 70) - 35;
    const finalDegree = absoluteTarget + offset;
    
    // Calculate new rotation by adding 5-8 full spins
    const baseRotation = Math.floor(currentRotation / 360) * 360;
    const extraSpins = (Math.floor(Math.random() * 4) + 5) * 360; // 5 to 8 spins
    const spinRotation = baseRotation + extraSpins + finalDegree;
    
    // Apply the rotation
    currentRotation = spinRotation;
    wheel.style.transform = `rotate(${currentRotation}deg)`;
    
    // Wait for the animation to finish
    setTimeout(() => {
        isSpinning = false;
        spinButton.disabled = false;
        showResult(targetIndex);
    }, 4000); // 4 seconds animation matches CSS
});

closeButton.addEventListener('click', () => {
    modal.classList.remove('active');
});

function showResult(index) {
    if (index === 2) {
        // "꽝"
        resultTitle.textContent = "아쉽네요!";
        resultTitle.style.color = "#ef4444";
        resultMessage.textContent = "다음 기회에 다시 도전해주세요.";
    } else {
        resultTitle.textContent = "축하합니다!";
        resultTitle.style.color = "#10b981";
        resultMessage.textContent = `[${items[index]}] 당첨되었습니다!`;
    }
    
    modal.classList.add('active');
}
