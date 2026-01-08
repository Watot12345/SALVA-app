/**
 * SALBA App - View
 * Handles all DOM manipulation and UI updates
 */

const AppView = {
    // DOM element selectors
    elements: {
        getScreen(screenNumber) {
            return document.getElementById(`screen${screenNumber}`);
        },

        getProgressBar() {
            return document.getElementById('progressBar');
        },

        getCodeDisplay() {
            return document.getElementById('codeDisplay');
        },

        getLocationButtons() {
            return document.querySelectorAll('#screen2 button');
        },

        getMobileInput() {
            return document.getElementById('mobileNumber');
        }
    },

    // Screen management
    screen: {
        show(screenNumber) {
            // Hide current active screen
            const activeScreen = document.querySelector('.screen.active');
            if (activeScreen) {
                activeScreen.classList.remove('active');
            }

            // Show target screen
            const targetScreen = AppView.elements.getScreen(screenNumber);
            if (targetScreen) {
                targetScreen.classList.add('active');
                targetScreen.classList.add('screen-transition');
            }

            // Show/hide bottom navigation based on screen
            const bottomNav = document.getElementById('bottomNav');
            if (screenNumber === 7) {
                bottomNav?.classList.remove('hidden');
            } else {
                bottomNav?.classList.add('hidden');
            }
        }
    },

    // Code display updates
    code: {
        updateDisplay(codeArray) {
            const digitBoxes = AppView.elements.getCodeDisplay().querySelectorAll('.digit-box');
            
            digitBoxes.forEach((box, index) => {
                if (index < codeArray.length) {
                    box.textContent = codeArray[index];
                    box.classList.add('bg-blue-50');
                } else {
                    box.textContent = '-';
                    box.classList.remove('bg-blue-50');
                }
            });
        }
    },

    // Location button management
    location: {
        disableButtons() {
            AppView.elements.getLocationButtons().forEach(btn => btn.disabled = true);
        },

        enableButtons() {
            AppView.elements.getLocationButtons().forEach(btn => btn.disabled = false);
        },

        showError(message) {
            alert(message);
        }
    },

    // Mobile input management
    mobile: {
        getValue() {
            return AppView.elements.getMobileInput().value;
        },

        setValue(value) {
            AppView.elements.getMobileInput().value = value;
        }
    },

    // Utility methods
    showAlert(message) {
        alert(message);
    },

    init() {
        // Initialize any view-specific setup
        console.log('View initialized');
    }
};
