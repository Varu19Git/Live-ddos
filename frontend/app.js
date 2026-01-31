const map=L.map("map").setView([20,2],2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:"© OpenStreetMap contributors"
}).addTo(map);

const attackSource =[55.7558,37.6173];

L.marker(attackSource)
    .addTo(map)
    .bindPopup("Attack Source:Moscow Russia");

map.setView(attackSource,4);


const attackTarget=[20.5937,78.9629];

L.marker(attackTarget)
    .addTo(map)
    .bindPopup("Target:India");

L.polyline([attackSource,attackTarget],{
    color:"red",
    weight:2
}).addTo(map);

