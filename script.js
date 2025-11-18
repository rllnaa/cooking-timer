// script.js
const timeInput = document.getElementById('time-input');
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const maskot = document.getElementById('chef-maskot');
const maskotStatus = document.getElementById('maskot-status');

let totalSeconds = 0;
let timerInterval = null;
let isRunning = false;

// --- UTILITY ---

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

function updateMaskot(status) {
    maskot.className = ''; // Hapus kelas status sebelumnya
    maskot.classList.add(status);

    if (status === 'cooking') {
        maskotStatus.textContent = "Sedang Sibuk Memasak... 🔥";
        maskot.textContent = '🍳'; // Ganti emoji saat memasak
    } else if (status === 'finished') {
        maskotStatus.textContent = "WAKTUNYA MAKAN! 🥳";
        maskot.textContent = '🛎️'; // Ganti emoji saat selesai
    } else { // 'idle' atau 'reset'
        maskotStatus.textContent = "Siap Memasak! (Atur waktu)";
        maskot.textContent = '🥚';
    }
}

// --- LOGIKA TIMER ---

function updateTimer() {
    if (totalSeconds <= 0) {
        clearInterval(timerInterval);
        isRunning = false;
        timerDisplay.textContent = "00:00";
        alert("Waktu Selesai! Makanan Siap!");
        
        updateMaskot('finished');
        
        startBtn.textContent = "Mulai Memasak! ▶️";
        pauseBtn.disabled = true;
        return;
    }

    totalSeconds--;
    timerDisplay.textContent = formatTime(totalSeconds);
}

function startTimer() {
    if (isRunning) return;
    
    // Ambil waktu dari input hanya jika timer baru dimulai dari 0
    if (totalSeconds === 0) {
        const minutes = parseInt(timeInput.value) || 0;
        totalSeconds = minutes * 60;
        if (totalSeconds <= 0) {
            alert("Harap masukkan waktu yang valid.");
            return;
        }
    }

    isRunning = true;
    timerInterval = setInterval(updateTimer, 1000); // 1000ms = 1 detik
    
    startBtn.textContent = "Lanjutkan";
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    
    updateMaskot('cooking');
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerInterval);
    isRunning = false;
    
    startBtn.textContent = "Lanjutkan ▶️";
    startBtn.disabled = false;
    pauseBtn.disabled = true;

    updateMaskot('idle');
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    totalSeconds = 0;
    
    // Set display kembali ke nilai default input
    const initialMinutes = parseInt(timeInput.value) || 5; 
    timerDisplay.textContent = formatTime(initialMinutes * 60);

    startBtn.textContent = "Mulai Memasak! ▶️";
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    
    updateMaskot('idle');
}

// --- EVENT LISTENERS ---
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
timeInput.addEventListener('change', resetTimer); // Reset saat input waktu diubah

// Inisialisasi tampilan awal
resetTimer();
