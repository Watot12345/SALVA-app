       // Screen management
        let currentScreen = 1;
        
        function switchScreen(screenNumber) {
            document.getElementById(`screen${currentScreen}`).classList.remove('active');
            document.getElementById(`screen${screenNumber}`).classList.add('active');
            document.getElementById(`screen${screenNumber}`).classList.add('screen-transition');
            currentScreen = screenNumber;
        }
        
        // Verification code functionality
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
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateCodeDisplay();
            
            // Auto-transition after loading progress completes
            const progressBar = document.getElementById('progressBar');
            if (progressBar) {
                progressBar.addEventListener('animationend', function() {
                    switchScreen(2);
                });
            }
        });