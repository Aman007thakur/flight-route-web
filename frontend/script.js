const planeIcon = L.icon({
iconUrl: "614.png",
iconSize: [40,40],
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

L.polyline(latlngs,{
color:'blue',
weight:4
}).addTo(map);


/* ✈ ANIMATION */

let plane = L.marker(latlngs[0],{icon:planeIcon}).addTo(map);

let i = 0;

function movePlane(){

if(i >= latlngs.length-1){
return;
}

let start = latlngs[i];
let end = latlngs[i+1];

let steps = 100;
let step = 0;

let latStep = (end[0]-start[0])/steps;
let lngStep = (end[1]-start[1])/steps;

let interval = setInterval(()=>{

step++;

let newLat = start[0] + latStep*step;
let newLng = start[1] + lngStep*step;

plane.setLatLng([newLat,newLng]);

if(step >= steps){
clearInterval(interval);
i++;
movePlane();
}

},30);

}

movePlane();

}