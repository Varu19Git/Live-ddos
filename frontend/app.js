const map=L.map("map").setView([20,2],2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:"© OpenStreetMap contributors"
}).addTo(map);

const attacks=[
    {
        source: [55.7558, 37.6173],   // Moscow
        target: [20.5937, 78.9629],   // India
        type: "UDP Flood"
    },
    {
        source: [40.7128, -74.0060],  // New York
        target: [35.6895, 139.6917],  // Tokyo
        type: "TCP SYN"
    },
    {
        source: [51.5074, -0.1278],   // London
        target: [48.8566, 2.3522],    // Paris
        type: "ICMP"
    }
];
const animatedLines=[];

attacks.forEach((attack)=>{
    //source dot
    L.circleMarker(attack.source,{
        radius:6,
        color:"red",
        fillOpacity:1
    }).addTo(map);

    //target dot
     L.circleMarker(attack.target,{
        radius:6,
        color:"blue",
        fillOpacity:1
    }).addTo(map);

    //attack line 

    const line = L.polyline([attack.source,attack.target],{
        color:"green",
        weight:2,
        dashArray:"5,10"
    }).addTo(map);

    animatedLines.push(line)
});

const allPoints=attacks.flatMap(a=>[a.source,a.target]);
map.fitBounds(allPoints);

let offset=0;
setInterval(()=>{
    offset=(offset-1)%50;
    animatedLines.forEach(line=>{
        line.setStyle({dashOffset:offset});
    });
},60);