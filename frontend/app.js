// ======================
// MAP SETUP
// ======================
const map = L.map("map").setView([20, 2], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// ======================
// STATE
// ======================
const socket = new WebSocket("ws://127.0.0.1:8000/ws");

const animatedLines = [];
const markers = [];
const MAX_ATTACKS = 5;

let firstAttack = true;
let offset = 0;

// ======================
// WEBSOCKET
// ======================
socket.onopen = () => {
  console.log("WebSocket connected");
};

socket.onmessage = (event) => {
  const attack = JSON.parse(event.data);
  renderAttack(attack);
};

socket.onerror = (err) => {
  console.error("WebSocket error:", err);
};

// ======================
// RENDER LOGIC
// ======================
function renderAttack(attack) {
  const { source, target, type } = attack;

  // Source marker
  const srcMarker = L.circleMarker(source, {
    radius: 6,
    color: "red",
    fillOpacity: 1
  }).addTo(map);

  // Target marker
  const tgtMarker = L.circleMarker(target, {
    radius: 6,
    color: "blue",
    fillOpacity: 1
  }).addTo(map);

  // Store markers
  markers.push(srcMarker, tgtMarker);

  // Animated line
  const line = L.polyline([source, target], {
    color: getColorByType(type),
    weight: 2,
    dashArray: "6,10"
  }).addTo(map);

  animatedLines.push(line);

  // Auto-fit only once
  if (firstAttack) {
    map.fitBounds([source, target], { maxZoom: 4 });
    firstAttack = false;
  }

  // Cleanup old visuals
  cleanupOldAttacks();
}

// ======================
// CLEANUP
// ======================
function cleanupOldAttacks() {
  while (animatedLines.length > MAX_ATTACKS) {
    const oldLine = animatedLines.shift();
    map.removeLayer(oldLine);

    const oldTarget = markers.shift();
    const oldSource = markers.shift();
    map.removeLayer(oldTarget);
    map.removeLayer(oldSource);
  }
}

// ======================
// HELPERS
// ======================
function getColorByType(type) {
  if (type === "UDP Flood") return "orange";
  if (type === "TCP SYN") return "red";
  if (type === "ICMP") return "blue";
  return "gray";
}

// ======================
// ANIMATION LOOP
// ======================
setInterval(() => {
  offset = (offset - 1 + 40) % 40;
  animatedLines.forEach(line => {
    line.setStyle({ dashOffset: offset });
  });
}, 60);
