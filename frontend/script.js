async function findRoute(){

const src=document.getElementById("src").value;
const dest=document.getElementById("dest").value;
const type=document.getElementById("type").value;

if(!src || !dest)
{
document.getElementById("result").innerText="Please enter both cities.";
return;
}

const url=`http://localhost:3000/route?src=${src}&dest=${dest}&type=${type}`;

try{

const response=await fetch(url);
const data=await response.json();

document.getElementById("result").innerText=data.result;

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
            label: route[i]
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
        }
    };

    new vis.Network(container, data, options);
}