

console.log("JS Loaded");
let isSearching = false;
const planeIcon = L.divIcon({
className: 'plane-icon',
html: "✈",

iconSize: [30,30],
iconAnchor: [20,20]
});

const cityCoordinates = {

Delhi: [28.6139, 77.2090],
Mumbai: [19.0760, 72.8777],
Bangalore: [12.9716, 77.5946],
Chennai: [13.0827, 80.2707],
Kolkata: [22.5726, 88.3639],
Hyderabad: [17.3850, 78.4867],
Ranchi:[23.3167, 85.3333],
};
async function findRoute(){
  
if(isSearching) return;
isSearching = true;
const btn = document.getElementById("searchBtn");
btn.disabled = true;

  
const src = document.getElementById("src").value.trim();
const dest = document.getElementById("dest").value.trim();
const type = document.getElementById("type").value;
if(!cityCoordinates[src] || !cityCoordinates[dest]){
    document.getElementById("result").innerText = "❌ Invalid city name";
    isSearching = false;
    btn.disabled = false;
    return;
}
if(!src || !dest){
    document.getElementById("result").innerText="Please enter both cities.";
    isSearching = false; 
    btn.disabled = false;   
    return;
}
document.getElementById("result").innerText = "Searching...";

const url = `http://localhost:3000/route?src=${src}&dest=${dest}&type=${type}`;

try{

const response = await fetch(url);
const data = await response.json();

console.log(data);
if (!data.dijkstra && !data.astar && !data.bfs) {
            document.getElementById("result").innerText = "No route found";

        return;
        }

let html = "";

if(data.dijkstra){
    html += `
    <div class="result-box dijkstra">
        <h3>🚀 Dijkstra (Best Route)</h3>
        <p>${data.dijkstra.replace(/\r?\n/g,"<br>")}</p>
    </div>`;
}

if(data.astar){
    html += `
    <div class="result-box astar">
        <h3>⭐ A* Search</h3>
        <p>${data.astar.replace(/\r?\n/g,"<br>")}</p>
    </div>`;
}

if(data.bfs){
    html += `
    <div class="result-box bfs">
        <h3>📍 BFS (Minimum Stops)</h3>
        <p>${data.bfs.replace(/\r?\n/g,"<br>")}</p>
    </div>`;
}

document.getElementById("result").innerHTML = html;


// ✅ Extract route from Dijkstra for map

if(data.dijkstra){

    const lines = data.dijkstra.split("/\r?\n");

    let routeLine = lines.find(line => line.includes("Route:"));

    if(routeLine){
        const routeCities = routeLine
            .replace("Route:", "")
            .trim()
            .split(" ")
            .filter(city => city !== "");

        console.log("Route Cities:", routeCities);

        if(routeCities.length > 0){
            drawMap(routeCities);
        }
    }
}
        isSearching = false; 
        btn.disabled= false;  // ✅ reset after processing

 }
catch(error){
console.error(error);
console.error("Frontend error:", error);
document.getElementById("result").innerText="Something went wrong (check console)";
isSearching = false; 
btn.disabled = false;  
}

}

let map;
function createCurve(start, end){

const points = [];

let lat1 = start[0];
let lng1 = start[1];

let lat2 = end[0];
let lng2 = end[1];


let midLat = (lat1 + lat2)/2;
let midLng = (lng1 + lng2)/2;


midLat += 2;


for(let t=0; t<=1; t+=0.02){

let lat =
(1-t)*(1-t)*lat1 +
2*(1-t)*t*midLat +
t*t*lat2;

let lng =
(1-t)*(1-t)*lng1 +
2*(1-t)*t*midLng +
t*t*lng2;

points.push([lat,lng]);

}
 
return points;

}
function drawMap(route){

if(map){
map.off();
map.remove();
map = null;
}
document.getElementById("map").innerHTML = "";
map = L.map('map').setView([20.5937,78.9629],5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:18
}).addTo(map);

const latlngs = [];

for(let city of route){

const coord = cityCoordinates[city];

if(coord){

L.marker(coord)
.addTo(map)
.bindPopup(city);

latlngs.push(coord);

}

}

const curvePath = [];

for(let i=0;i<latlngs.length-1;i++){

const curve = createCurve(latlngs[i], latlngs[i+1]);

curvePath.push(...curve);

}

L.polyline(curvePath,{
color:'blue',
weight:4
}).addTo(map);

if(curvePath.length === 0) return;
/* ✈ ANIMATION */
let plane = L.marker(curvePath[0],{
icon:planeIcon,
rotationAngle:0
}).addTo(map);

let index = 0;
let speed = 0.5;   // controls animation speed

function animatePlane(){

if(index >= curvePath.length - 1) return;

let current = curvePath[Math.floor(index)];
let next = curvePath[Math.floor(index) + 1];

plane.setLatLng(current);

/* rotate plane toward next point */

let angle = getAngle(current, next);
plane.setRotationAngle(angle + 270);

/* move along curve */

index += speed;

requestAnimationFrame(animatePlane);

}

animatePlane();
}
function getAngle(start, end){

const lat1 = start[0] * Math.PI / 180;
const lat2 = end[0] * Math.PI / 180;

const dLon = (end[1] - start[1]) * Math.PI / 180;

const y = Math.sin(dLon) * Math.cos(lat2);
const x =
Math.cos(lat1) * Math.sin(lat2) -
Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

let bearing = Math.atan2(y, x) * 180 / Math.PI;

bearing = (bearing + 360) % 360;

return bearing;

}
async function loadHistory(){

const res = await fetch("http://localhost:3000/history");
const data = await res.json();

const list = document.getElementById("historyList");
list.innerHTML = "";

data.forEach(item => {

const li = document.createElement("li");

li.innerText = `${item.source} → ${item.destination} (${item.type})`;

list.appendChild(li);

});

}

document.getElementById("searchBtn").addEventListener("click", function(){
    findRoute();
});
