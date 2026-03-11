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
drawGraph(routeCities);
drawMap(routeCities);
}

/* -------- END -------- */

}
catch(error){

document.getElementById("result").innerText="Server error.";

}

}


function drawGraph(route) {

    const nodes = [];
    const edges = [];

    for (let i = 0; i < route.length; i++) {

        nodes.push({
            id: i,
            label: route[i],
            color :i === 0 ? "green" : (i === route.length - 1 ? "red" : "blue")    
        });

        if (i > 0) {
            edges.push({
                from: i - 1,
                to: i
            });
        }
    }

    const container = document.getElementById("graph");

    const data = {
        nodes: new vis.DataSet(nodes),
        edges: new vis.DataSet(edges)
    };

    const options = {
        edges: {
            arrows: "to"
        },
        nodes: {
            shape: "dot",
            size: 20
        },
        physics: {
            enabled: true
        }
    };

    new vis.Network(container, data, options);
}
function drawMap(route){

const map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 18
}).addTo(map);

const latlngs = [];

for(let city of route){

const coord = cityCoordinates[city];

if(coord){

L.marker(coord).addTo(map).bindPopup(city);

latlngs.push(coord);

}

}

L.polyline(latlngs, {color:'blue'}).addTo(map);

}