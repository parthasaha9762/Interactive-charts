const months=['Jan','Feb','Mar','Apr','May','Jun'];
const revenue=[50000,60000,55000,70000,75000,80000];
const expenses=[30000,35000,32000,40000,42000,45000];
const profit=[20000,25000,23000,30000,33000,35000];

let popupChart;

// DARK MODE TOGGLE
function toggleDarkMode(){
    document.body.classList.toggle("dark");

    const icon=document.getElementById("toggleIcon");

    if(document.body.classList.contains("dark")){
        icon.innerHTML="🌙";
    }else{
        icon.innerHTML="☀️";
    }
}

// MAIN CHARTS
new Chart(document.getElementById("lineChart"),{
type:"line",
data:{
labels:months,
datasets:[
{
label:"Revenue",
data:revenue,
borderColor:"red",
fill:true,
tension:0.4
},
{
label:"Expenses",
data:expenses,
borderColor:"blue",
fill:true,
tension:0.4
},
{
label:"Profit",
data:profit,
borderColor:"green",
fill:true,
tension:0.4
}]
},
options:{plugins:{legend:{position:"top"}}}
});

new Chart(document.getElementById("barChart"),{
type:"bar",
data:{
labels:months,
datasets:[{
label:"Revenue",
data:revenue,
backgroundColor:"aqua"
}]
},
options:{plugins:{legend:{position:"top"}}}
});

new Chart(document.getElementById("pieChart"),{
type:"pie",
data:{
labels:["Reinvestment","Salary","Misc"],
datasets:[{
data:[40,35,25],
backgroundColor:["red","blue","yellow"],
hoverOffset:18
}]
},
options:{plugins:{legend:{position:"top"}}}
});

// POPUP CHART
function openPopup(type){
document.getElementById("popup").style.display="flex";

if(popupChart){
popupChart.destroy();
}

let config={};

if(type==="line"){
document.getElementById("popupTitle").innerText="Line Chart";
config={
type:"line",
data:{
labels:months,
datasets:[
{label:"Revenue",data:revenue,borderColor:"red",fill:true,tension:0.4},
{label:"Expenses",data:expenses,borderColor:"blue",fill:true,tension:0.4},
{label:"Profit",data:profit,borderColor:"green",fill:true,tension:0.4}
]}
};
}

if(type==="bar"){
document.getElementById("popupTitle").innerText="Bar Chart";
config={
type:"bar",
data:{
labels:months,
datasets:[{label:"Revenue",data:revenue,backgroundColor:"aqua"}]
}
};
}

if(type==="pie"){
document.getElementById("popupTitle").innerText="Pie Chart";
config={
type:"pie",
data:{
labels:["Reinvestment","Salary","Misc"],
datasets:[{
data:[40,35,25],
backgroundColor:["red","blue","yellow"]
}]
}
};
}

config.options={
responsive:true,
maintainAspectRatio:false,
plugins:{legend:{position:"top"}}
};

popupChart=new Chart(document.getElementById("popupCanvas"),config);
}

function closePopup(){
document.getElementById("popup").style.display="none";

if(popupChart){
popupChart.destroy();
}
}
