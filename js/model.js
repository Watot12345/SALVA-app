/**
 * SALBA App - Model
 * Handles all data management and business logic
 */

const AppModel = {
    // Application state
    state: {
        currentScreen: 1,
        totalScreens: 7,
        userLocation: null,
        locationPermission: null,
        mobileNumber: '',
        verificationCode: [],
        codeLength: 4,
        isLoadingLocation: false
    },

    // Location management
    location: {
        requestOnce() {
            AppModel.state.isLoadingLocation = true;
            return AppModel.location.getCurrentPosition('once');
        },

        requestWhileUsing() {
            AppModel.state.isLoadingLocation = true;
            return AppModel.location.getCurrentPosition('always');
        },

        skip() {
            AppModel.state.locationPermission = 'denied';
            return Promise.resolve();
        },

        getCurrentPosition(permission) {
            return new Promise((resolve, reject) => {
                if (!navigator.geolocation) {
                    AppModel.state.isLoadingLocation = false;
                    AppModel.state.locationPermission = 'unavailable';
                    reject(new Error('Geolocation not supported'));
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        AppModel.state.userLocation = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                            accuracy: position.coords.accuracy,
                            timestamp: position.timestamp
                        };
                        AppModel.state.locationPermission = permission;
                        AppModel.state.isLoadingLocation = false;
                        console.log('Location obtained:', AppModel.state.userLocation);
                        resolve(AppModel.state.userLocation);
                    },
                    (error) => {
                        AppModel.state.isLoadingLocation = false;
                        AppModel.state.locationPermission = 'error';
                        console.warn('Geolocation error:', error.message);
                        reject(error);
                    }
                );
            });
        }
    },

    // Screen management
    screen: {
        getCurrentScreen() {
            return AppModel.state.currentScreen;
        },

        goToScreen(screenNumber) {
            if (screenNumber >= 1 && screenNumber <= AppModel.state.totalScreens) {
                AppModel.state.currentScreen = screenNumber;
                return true;
            }
            return false;
        },

        nextScreen() {
            return AppModel.screen.goToScreen(AppModel.state.currentScreen + 1);
        },

        previousScreen() {
            return AppModel.screen.goToScreen(AppModel.state.currentScreen - 1);
        }
    },

    // Verification code management
    code: {
        addDigit(digit) {
            if (AppModel.state.verificationCode.length < AppModel.state.codeLength) {
                AppModel.state.verificationCode.push(digit);
                return true;
            }
            return false;
        },

        deleteDigit() {
            if (AppModel.state.verificationCode.length > 0) {
                AppModel.state.verificationCode.pop();
                return true;
            }
            return false;
        },

        clearCode() {
            AppModel.state.verificationCode = [];
            return true;
        },

        getCode() {
            return AppModel.state.verificationCode;
        },

        isComplete() {
            return AppModel.state.verificationCode.length === AppModel.state.codeLength;
        },

        verify() {
            if (this.isComplete()) {
                return true;
            }
            return false;
        }
    },

    // Mobile number management
    mobile: {
        setNumber(number) {
            AppModel.state.mobileNumber = number;
        },

        getNumber() {
            return AppModel.state.mobileNumber;
        }
    },

    // Get current state
    getState() {
        return AppModel.state;
    }
};
