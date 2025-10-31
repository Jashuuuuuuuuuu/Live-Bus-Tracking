// Initialize map and set its view
const map = L.map("map").setView([20.5937, 78.9629], 5);

// Load and display tile layer (OpenStreetMap)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Custom bus icon
const busIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61212.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Add the bus marker to the map
let busMarker = L.marker([20.5937, 78.9629], { icon: busIcon }).addTo(map);

// Tracking variables
let tracking = false;
let interval;

// Simulate bus movement
function moveBus() {
  const { lat, lng } = busMarker.getLatLng();
  const newLat = lat + (Math.random() - 0.5) * 0.2;
  const newLng = lng + (Math.random() - 0.5) * 0.2;

  busMarker.setLatLng([newLat, newLng]);
  map.panTo([newLat, newLng]);
}

// Start tracking
document.getElementById("startTracking").addEventListener("click", () => {
  if (!tracking) {
    interval = setInterval(moveBus, 2000);
    tracking = true;
  }
});

// Stop tracking
document.getElementById("stopTracking").addEventListener("click", () => {
  clearInterval(interval);
  tracking = false;
});

