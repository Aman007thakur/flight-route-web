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