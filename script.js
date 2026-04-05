let role = localStorage.getItem("role") || "viewer";

let data = JSON.parse(localStorage.getItem("data")) || [
  {name:"Food",amount:500,category:"Food",date:"2026-04-01"},
  {name:"Travel",amount:1200,category:"Travel",date:"2026-03-01"}
];

const roleSelect = document.getElementById("role");
const roleText = document.getElementById("roleText");

if(roleSelect){
  roleSelect.value = role;

  roleSelect.onchange = ()=>{
    localStorage.setItem("role",roleSelect.value);
    location.reload();
  };
}

if(roleText) roleText.innerText = role;

// DARK MODE
const toggle = document.getElementById("darkToggle");
if(toggle){
  toggle.onclick = ()=>{
    document.body.classList.toggle("bg-white");
    document.body.classList.toggle("text-black");
  };
}

// ADMIN
const addBtn = document.getElementById("addBtn");
if(addBtn && role==="admin"){
  addBtn.classList.remove("hidden");
}

// TABLE
const table = document.getElementById("transactions");
if(table){
  data.forEach(t=>{
    table.innerHTML += `<tr>
    <td>${t.name}</td>
    <td>₹${t.amount}</td>
    <td>${t.category}</td>
    </tr>`;
  });
}

// INSIGHTS
function insights(){
  let total = data.reduce((s,t)=>s+t.amount,0);
  document.getElementById("insights").innerHTML = `
  <div class="card">₹${total}</div>
  <div class="card">Count ${data.length}</div>
  <div class="card">Avg ₹${Math.round(total/data.length)}</div>
  <div class="card">Active</div>`;
}
if(document.getElementById("insights")) insights();

// CHARTS
if(window.Chart){
  new Chart(monthlyChart,{
    type:"bar",
    data:{labels:["Jan","Feb","Mar"],datasets:[{data:[500,800,1200]}]}
  });

  new Chart(categoryChart,{
    type:"pie",
    data:{labels:["Food","Travel"],datasets:[{data:[500,1200]}]}
  });

  new Chart(lineChart,{
    type:"line",
    data:{labels:["1","2","3"],datasets:[{data:[200,500,900]}]}
  });
}

// ACTIVITY
if(document.getElementById("activity")){
  data.forEach(t=>{
    activity.innerHTML += `<p>${t.name} ₹${t.amount}</p>`;
  });
}

// SMART
if(document.getElementById("smartInsights")){
  smartInsights.innerHTML = `<p>Highest spending detected</p>`;
}