const players=[
 {name:"AquaPlayer",tier:"T1",points:1840,region:"ASIA"},
 {name:"VoidRush",tier:"T1",points:1795,region:"EU"},
 {name:"FrostByte",tier:"T2",points:1710,region:"ASIA"},
 {name:"ClutchGod",tier:"T2",points:1660,region:"NA"},
 {name:"Nexu",tier:"T3",points:1540,region:"ASIA"},
 {name:"ShadowPvP",tier:"T3",points:1495,region:"EU"},
 {name:"BlockMaster",tier:"T4",points:1370,region:"ASIA"},
 {name:"Zenith",tier:"T4",points:1290,region:"NA"},
 {name:"PixelRush",tier:"T5",points:1160,region:"ASIA"}
];
const tbody=document.getElementById("players");
function render(q=""){
 tbody.innerHTML=players.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())).map((p,i)=>`<tr><td>${i+1}</td><td class="player">${p.name}</td><td><span class="tierBadge">${p.tier}</span></td><td>${p.points}</td><td>${p.region}</td></tr>`).join("");
}
document.getElementById("search").addEventListener("input",e=>render(e.target.value));
document.getElementById("themeBtn").onclick=()=>document.body.classList.toggle("light");
render();