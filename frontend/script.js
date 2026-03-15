const planeIcon = L.divIcon({
className: 'plane-icon',
html: "✈",
// iconUrl: "614.png",
iconSize: [30,30],
iconAnchor: [20,20]
});

const cityCoordinates = {

Delhi: [28.6139, 77.2090],
Mumbai: [19.0760, 72.8777],
Bangalore: [12.9716, 77.5946],
Chennai: [13.0827, 80.2707],
Kolkata: [22.5726, 88.3639],
Hyderabad: [17.3850, 78.4867]

};
async function findRoute(){

const src = document.getElementById("src").value;
const dest = document.getElementById("dest").value;
const type = document.getElementById("type").value;

if(!src || !dest){
    document.getElementById("result").innerText="Please enter both cities.";
    return;
}

const url = `http://localhost:3000/route?src=${src}&dest=${dest}&type=${type}`;

try{

const response = await fetch(url);
const data = await response.json();

document.getElementById("result").innerText = data.result;

/* -------- ADD THIS PART -------- */

const lines = data.result.split("\n");

if(lines.length > 1){

const routeLine = lines[1]; 
const routeCities = routeLine
.replace("Route: ", "")
.trim()
.split(" ")
.filter(city => city !== "");
drawMap(routeCities);
}

/* -------- END -------- */

}
catch(error){

document.getElementById("result").innerText="Server error.";

}

}

let map;
function createCurve(start, end){

const points = [];

let lat1 = start[0];
let lng1 = start[1];

let lat2 = end[0];
let lng2 = end[1];

/* midpoint */
let midLat = (lat1 + lat2)/2;
let midLng = (lng1 + lng2)/2;

/* curve offset */
midLat += 2;

/* create curve */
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
map.remove();
}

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


/* ✈ ANIMATION */
let plane = L.marker(curvePath[0],{
icon:planeIcon,
rotationAngle:0
}).addTo(map);

let index = 0;

function animatePlane(){

if(index >= curvePath.length-1) return;

let current = curvePath[index];
let next = curvePath[index+1];

plane.setLatLng(current);

/* calculate direction */

let angle = getAngle(current,next);

plane.setRotationAngle(angle);

index++;

requestAnimationFrame(animatePlane);

}

animatePlane();
}
function getAngle(start, end){

let dy = end[0] - start[0];
let dx = end[1] - start[1];

let angle = Math.atan2(dx,dy) * 180 / Math.PI;

// angle = angle + 90;

return angle;
}