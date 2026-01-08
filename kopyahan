/**
 * SALBA App - Controller
 * Handles all user interactions and coordinates between Model and View
 */

const AppController = {
    // Initialization
    init() {
        this.showModal(1); // Start with loading screen modal
        this.setupEventListeners();
        this.setupAutoTransitions();
        this.setupSwipeGestures();
        this.getGlobalFunctions();
        console.log('Controller initialized');
    },

    // Modal system
    showModal(screenNumber) {
        // Hide all modals
        document.querySelectorAll('.modal-content').forEach(m => m.classList.add('hidden'));
        
        // Show overlay and container if not main app
        if (screenNumber < 7) {
            document.getElementById('modalOverlay').classList.remove('hidden');
            document.getElementById('modalContainer').classList.remove('hidden');
            document.getElementById('mainApp').classList.add('hidden');
            
            // Show specific modal
            const modal = document.getElementById(`modal-screen${screenNumber}`);
            if (modal) {
                modal.classList.remove('hidden');
            }
        } else {
            // Show main app
            document.getElementById('modalOverlay').classList.add('hidden');
            document.getElementById('modalContainer').classList.add('hidden');
            document.getElementById('mainApp').classList.remove('hidden');
        }
        
        AppModel.state.currentScreen = screenNumber;
    },

    // Event listeners setup
    setupEventListeners() {
        // Location buttons
        document.querySelector('button[onclick="requestLocationOnce()"]')?.addEventListener('click', () => {
            this.handleLocationOnce();
        });

        document.querySelector('button[onclick="requestLocationWhileUsing()"]')?.addEventListener('click', () => {
            this.handleLocationWhileUsing();
        });

        document.querySelector('button[onclick="skipLocation()"]')?.addEventListener('click', () => {
            this.handleSkipLocation();
        });

        // Verification code keypad
        for (let i = 0; i <= 9; i++) {
            const btn = document.querySelector(`button[onclick="addDigit(${i})"]`);
            btn?.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleAddDigit(i);
            });
        }

        // Verification code actions
        document.querySelector('button[onclick="clearDigit()"]')?.addEventListener('click', () => {
            this.handleClearCode();
        });

        document.querySelector('button[onclick="deleteDigit()"]')?.addEventListener('click', () => {
            this.handleDeleteDigit();
        });

        document.querySelector('button[onclick="verifyCode()"]')?.addEventListener('click', () => {
            this.handleVerifyCode();
        });
    },

    // Location handling
    handleLocationOnce() {
        AppView.location.disableButtons();
        AppModel.location.requestOnce()
            .then(() => {
                AppView.location.enableButtons();
                this.navigateToScreen(3);
            })
            .catch((error) => {
                AppView.location.enableButtons();
                AppView.location.showError('Failed to get location: ' + error.message);
                this.navigateToScreen(3);
            });
    },

    handleLocationWhileUsing() {
        AppView.location.disableButtons();
        AppModel.location.requestWhileUsing()
            .then(() => {
                AppView.location.enableButtons();
                this.navigateToScreen(3);
            })
            .catch((error) => {
                AppView.location.enableButtons();
                AppView.location.showError('Failed to get location: ' + error.message);
                this.navigateToScreen(3);
            });
    },

    handleSkipLocation() {
        AppModel.location.skip();
        this.navigateToScreen(3);
    },

    // Verification code handling
    handleAddDigit(digit) {
        if (AppModel.code.addDigit(digit)) {
            AppView.code.updateDisplay(AppModel.code.getCode());
        }
    },

    handleDeleteDigit() {
        if (AppModel.code.deleteDigit()) {
            AppView.code.updateDisplay(AppModel.code.getCode());
        }
    },

    handleClearCode() {
        AppModel.code.clearCode();
        AppView.code.updateDisplay(AppModel.code.getCode());
    },

    handleVerifyCode() {
        if (AppModel.code.verify()) {
            AppView.showAlert('Code verified successfully! Redirecting to main interface...');
            this.navigateToScreen(7);
        } else {
            AppView.showAlert('Please enter the complete 4-digit code.');
        }
    },

    // Screen navigation
    navigateToScreen(screenNumber) {
        if (AppModel.screen.goToScreen(screenNumber)) {
            this.showModal(screenNumber);
        }
    },

    // Auto-transitions
    setupAutoTransitions() {
        const progressBar = AppView.elements.getProgressBar();
        if (progressBar) {
            progressBar.addEventListener('animationend', () => {
                this.navigateToScreen(2);
            });
        }
    },

    // Swipe gesture support
    setupSwipeGestures() {
        let touchStartX = 0;
        let touchEndX = 0;
        const swipeThreshold = 50;

        document.addEventListener('touchstart', (event) => {
            touchStartX = event.changedTouches[0].screenX;
        }, false);

        document.addEventListener('touchend', (event) => {
            touchEndX = event.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX, swipeThreshold);
        }, false);
    },

    handleSwipe(startX, endX, threshold) {
        const distance = startX - endX;

        // Right swipe - go back
        if (distance < -threshold) {
            this.navigateToScreen(AppModel.state.currentScreen - 1);
        }

        // Left swipe - go forward
        if (distance > threshold) {
            this.navigateToScreen(AppModel.state.currentScreen + 1);
        }
    },

    // Global functions for backward compatibility
    getGlobalFunctions() {
        const self = this;
        window.requestLocationOnce = function() { return self.handleLocationOnce(); };
        window.requestLocationWhileUsing = function() { return self.handleLocationWhileUsing(); };
        window.skipLocation = function() { return self.handleSkipLocation(); };
        window.addDigit = function(digit) { return self.handleAddDigit(digit); };
        window.deleteDigit = function() { return self.handleDeleteDigit(); };
        window.clearDigit = function() { return self.handleClearCode(); };
        window.verifyCode = function() { return self.handleVerifyCode(); };
        window.switchScreen = function(screen) { return self.navigateToScreen(screen); };
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    AppView.init();
    AppController.getGlobalFunctions();
    AppController.init();
    AppView.code.updateDisplay(AppModel.code.getCode());
});
// -----------------------------
// Verification Code Functionality
// -----------------------------
let verificationCode = [];
const codeLength = 4;

function addDigit(digit) {
    if (verificationCode.length < codeLength) {
        verificationCode.push(digit);
        updateCodeDisplay();
    }
}

function deleteDigit() {
    if (verificationCode.length > 0) {
        verificationCode.pop();
        updateCodeDisplay();
    }
}

function clearDigit() {
    verificationCode = [];
    updateCodeDisplay();
}

function updateCodeDisplay() {
    const codeDisplay = document.getElementById('codeDisplay');
    if (!codeDisplay) return;

    const digitBoxes = codeDisplay.querySelectorAll('.digit-box');

    for (let i = 0; i < digitBoxes.length; i++) {
        if (i < verificationCode.length) {
            digitBoxes[i].textContent = verificationCode[i];
            digitBoxes[i].classList.add('bg-blue-50');
        } else {
            digitBoxes[i].textContent = '-';
            digitBoxes[i].classList.remove('bg-blue-50');
        }
    }
}

function verifyCode() {
    if (verificationCode.length === codeLength) {
        alert('Code verified successfully! Redirecting to main interface...');
        switchScreen(7);
    } else {
        alert('Please enter the complete 4-digit code.');
    }
}
