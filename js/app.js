// -----------------------------
// Location UI Functions
// -----------------------------
let map; // global variable for map

function showLocationUI() {
    const modal = document.getElementById('locationModal');
    if (modal) modal.classList.remove('hidden'); // show modal first

    // Wait for the modal to render before initializing the map
    setTimeout(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                // Initialize map only once
                if (!map) {
                    map = L.map('map').setView([lat, lng], 13);

                    // Add OpenStreetMap tiles
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: '&copy; OpenStreetMap contributors'
                    }).addTo(map);

                    // Add a marker at user's location
                    L.marker([lat, lng]).addTo(map)
                        .bindPopup('You are here')
                        .openPopup();
                } else {
                    // If map already exists, just set the view and update
                    map.setView([lat, lng], 13);
                }

                // Important: Tell Leaflet to recalc the map size
                map.invalidateSize();
            }, (error) => {
                alert('Could not get your location.');
            });
        } else {
            alert('Geolocation is not supported by your browser.');
        }
    }, 100); // small delay to ensure modal is visible
}
function allowLocation(permissionType) {
    // Optionally, you can check permissionType if you want
    console.log("Location allowed: " + permissionType);
    // Redirect to auth.html
    window.location.href = "html/auth.html";
}

function denyLocation() {
    alert("Please open your location to continue.");
}






