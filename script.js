let limit = 100;

/* SIGNUP */

function signup(){

let user = document.getElementById("signupUser").value;
let pass = document.getElementById("signupPass").value;

localStorage.setItem("username",user);
localStorage.setItem("password",pass);

localStorage.setItem("name",document.getElementById("name").value);
localStorage.setItem("contact",document.getElementById("contact").value);
localStorage.setItem("email",document.getElementById("email").value);
localStorage.setItem("address",document.getElementById("address").value);
localStorage.setItem("family",document.getElementById("family").value);
localStorage.setItem("tankQuantity",document.getElementById("tankQuantity").value);
localStorage.setItem("tankType",document.getElementById("tankType").value);
localStorage.setItem("refill",document.getElementById("refill").value);

alert("Account Created Successfully");

window.location="login.html";
}

/* LOGIN */

function login(){

let user = document.getElementById("loginUser").value;
let pass = document.getElementById("loginPass").value;

let storedUser = localStorage.getItem("username");
let storedPass = localStorage.getItem("password");

if(user === storedUser && pass === storedPass){
window.location="home.html";
}
else{
alert("Invalid Login");
}

}

/* HOME PAGE */
function toggleMenu(){

let menu = document.getElementById("sideMenu");

if(menu.style.right === "0px"){
menu.style.right = "-250px";
}
else{
menu.style.right = "0px";
}

}

/* LOG WATER USAGE */

function logWater(){

let bathing = parseInt(document.getElementById("bathing").value) || 0;
let cooking = parseInt(document.getElementById("cooking").value) || 0;
let washing = parseInt(document.getElementById("washing").value) || 0;
let drinking = parseInt(document.getElementById("drinking").value) || 0;
let cleaning = parseInt(document.getElementById("cleaning").value) || 0;

let todayTotal = bathing + cooking + washing + drinking + cleaning;

if(todayTotal === 0){
document.getElementById("errorMsg").innerText="Enter at least one value";
return;
}
else{
document.getElementById("errorMsg").innerText="";
}
let total = parseInt(localStorage.getItem("waterTotal")) || 0;
total += todayTotal;

localStorage.setItem("waterTotal", total);

/* SAVE HISTORY */

let history = JSON.parse(localStorage.getItem("history")) || [];

let entry = {
date: new Date().toLocaleDateString(),
bathing:bathing,
cooking:cooking,
washing:washing,
drinking:drinking,
cleaning:cleaning,
total:todayTotal
};

history.push(entry);

localStorage.setItem("history", JSON.stringify(history));

updateStreak();
updateProgress();
updateTank();
updateBadges();
loadLog();
clearInputs();

}

/* DISPLAY LOG */
function loadLog(){

let tableBody = document.getElementById("logBody");

if(!tableBody) return;

let history = JSON.parse(localStorage.getItem("history")) || [];

tableBody.innerHTML="";

history.forEach(function(item){

let row = document.createElement("tr");

row.innerHTML = `
<td>${item.date}</td>
<td>${item.bathing}</td>
<td>${item.cooking}</td>
<td>${item.washing}</td>
<td>${item.drinking}</td>
<td>${item.cleaning}</td>
<td><b>${item.total}</b></td>
`;
tableBody.appendChild(row);
});}

/* CLEAR INPUTS */

function clearInputs(){

if(document.getElementById("bathing")) document.getElementById("bathing").value="";
if(document.getElementById("cooking")) document.getElementById("cooking").value="";
if(document.getElementById("washing")) document.getElementById("washing").value="";
if(document.getElementById("drinking")) document.getElementById("drinking").value="";
if(document.getElementById("cleaning")) document.getElementById("cleaning").value="";

}

/* PROGRESS BAR */
function updateProgress(){

let totalUsed = parseInt(localStorage.getItem("waterTotal")) || 0;

let tankCapacity = parseInt(localStorage.getItem("tankQuantity")) || 100;

let percent = (totalUsed / tankCapacity) * 100;

if(percent > 100){
percent = 100;
}

if(document.getElementById("progressBar")){
document.getElementById("progressBar").style.width = percent + "%";
}

if(document.getElementById("progressText")){
document.getElementById("progressText").innerText =
totalUsed + "L / " + tankCapacity + "L used";
}

}
function updateTank(){

let tankCapacity = parseInt(localStorage.getItem("tankQuantity")) || 100;
let totalUsed = parseInt(localStorage.getItem("waterTotal")) || 0;

let remainingWater = tankCapacity - totalUsed;

if(remainingWater < 0){
remainingWater = 0;
}

let percent = (remainingWater / tankCapacity) * 100;

/* UPDATE TANK HEIGHT */
if(document.getElementById("waterLevel")){
document.getElementById("waterLevel").style.height = percent + "%";
}

/* TEXT DISPLAY */
if(document.getElementById("tankText")){
document.getElementById("tankText").innerText =
remainingWater + "L remaining";
}

if(document.getElementById("remaining")){
document.getElementById("remaining").innerText =
remainingWater + " L";
}

/* 🔴 LOW WATER ALERT */
let warning = document.getElementById("warningMsg");

if(remainingWater < 250){

// Change tank color to RED
document.getElementById("waterLevel").style.background = "red";

// Show warning message
if(warning){
warning.innerText = "⚠️ Low Water Level! Please refill tank";
}

// Optional popup (only once)
if(!localStorage.getItem("alertShown")){
alert("⚠️ Water level below 250L! Please refill tank.");
localStorage.setItem("alertShown", "true");
}

}else{

// Normal color
document.getElementById("waterLevel").style.background = "#2c7fb8";

// Remove warning
if(warning){
warning.innerText = "";
}

// Reset alert flag
localStorage.removeItem("alertShown");
}

}
function refillTank(){

let refill = parseInt(document.getElementById("refillAmount").value);

if(!refill || refill <= 0){
alert("Enter valid refill amount");
return;
}

let totalUsed = parseInt(localStorage.getItem("waterTotal")) || 0;

/* reduce used water (refill effect) */
totalUsed -= refill;

if(totalUsed < 0){
totalUsed = 0;
}

localStorage.setItem("waterTotal", totalUsed);

/* update UI */
updateTank();
updateProgress();

document.getElementById("refillAmount").value = "";

alert("Tank refilled successfully!");
}
/* STREAK SYSTEM */

function updateStreak(){

let streak = parseInt(localStorage.getItem("streak")) || 0;
let lastDate = localStorage.getItem("lastLogDate");

let today = new Date().toLocaleDateString();

if(lastDate !== today){

streak++;

localStorage.setItem("streak", streak);
localStorage.setItem("lastLogDate", today);

}

if(document.getElementById("streak")){
document.getElementById("streak").innerText = streak + " Days";
}

}
function unlockBadge(badgeName){

let badges = JSON.parse(localStorage.getItem("unlockedBadges")) || [];

if(!badges.includes(badgeName)){

badges.push(badgeName);

localStorage.setItem("unlockedBadges", JSON.stringify(badges));

}

}

/* BADGE SYSTEM */

function updateBadges(){

let badgeList = document.getElementById("badgeList");

if(!badgeList) return;

badgeList.innerHTML="";

let streak = parseInt(localStorage.getItem("streak")) || 0;

if(streak >= 3){
let li = document.createElement("li");
li.innerText="💧 Water Saver (3 Day Streak)";
badgeList.appendChild(li);
}

if(streak >= 7){
let li = document.createElement("li");
li.innerText="🌱 Eco Hero (7 Day Streak)";
badgeList.appendChild(li);
}

if(streak >= 30){
let li = document.createElement("li");
li.innerText="🏆 Water Master (30 Day Streak)";
badgeList.appendChild(li);
}

if(badgeList.innerHTML===""){
badgeList.innerHTML="<li>No badges yet</li>";
}}
function loadCharts(){

let history = JSON.parse(localStorage.getItem("history")) || [];

if(history.length === 0) return;

/* DAILY DATA */

let dates = history.map(item => item.date);
let totals = history.map(item => item.total);

/* DAILY CHART */
if(document.getElementById("dailyChart")){
new Chart(document.getElementById("dailyChart"),{
type:"line",
data:{
labels:dates,
datasets:[{
label:"Daily Water Usage (L)",
data:totals,
borderColor:"blue",
backgroundColor:"lightblue",
fill:false
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}


/* WEEKLY DATA */

let weeklyTotals = {};
history.forEach(item => {

let date = new Date(item.date);
let week = Math.ceil(date.getDate()/7);

let key = date.getMonth()+1 + "-W" + week;

weeklyTotals[key] = (weeklyTotals[key] || 0) + item.total;

});

let weekLabels = Object.keys(weeklyTotals);
let weekData = Object.values(weeklyTotals);

/* WEEKLY CHART */

if(document.getElementById("weeklyChart")){
new Chart(document.getElementById("weeklyChart"),{
type:"bar",
data:{
labels:weekLabels,
datasets:[{
label:"Weekly Water Usage (L)",
data:weekData,
backgroundColor:"green"
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}


/* MONTHLY DATA */

let monthlyTotals = {};

history.forEach(item => {

let date = new Date(item.date);
let month = date.getMonth()+1;

monthlyTotals[month] = (monthlyTotals[month] || 0) + item.total;

});

let monthLabels = Object.keys(monthlyTotals);
let monthData = Object.values(monthlyTotals);

/* MONTHLY CHART */

if(document.getElementById("monthlyChart")){
new Chart(document.getElementById("monthlyChart"),{
type:"bar",
data:{
labels:monthLabels,
datasets:[{
label:"Monthly Water Usage (L)",
data:monthData,
backgroundColor:"orange"
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}}


function loadBadges(){

let grid = document.getElementById("badgeGrid");
let list = document.getElementById("badgeList");

let unlockedBadges = [];

let streak = parseInt(localStorage.getItem("streak")) || 0;
let total = parseInt(localStorage.getItem("waterTotal")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

let badges = [

{
name:"First Drop",
icon:"💧",
desc:"Log water for the first time",
unlock: history.length >= 1
},

{
name:"Eco Starter",
icon:"🌱",
desc:"Maintain 3 day streak",
unlock: streak >= 3
},

{
name:"Consistency Hero",
icon:"🔥",
desc:"Maintain 7 day streak",
unlock: streak >= 7
},

{
name:"Water Champion",
icon:"🏆",
desc:"Maintain 30 day streak",
unlock: streak >= 30
},

{
name:"Hydration Hero",
icon:"🚰",
desc:"Stay under daily limit",
unlock: total <= 100 && total > 0
},

{
name:"Ultra Saver",
icon:"💎",
desc:"Use less than 50L in a day",
unlock: total <= 50 && total > 0
},

{
name:"Weekly Warrior",
icon:"📅",
desc:"Log water for 7 days",
unlock: history.length >= 7
},

{
name:"Monthly Master",
icon:"🌙",
desc:"Log water for 30 days",
unlock: history.length >= 30
},

{
name:"Rain Saver",
icon:"🌧",
desc:"Use less than 30L",
unlock: total <= 30 && total > 0
},

{
name:"Water Genius",
icon:"🧠",
desc:"Maintain streak for 14 days",
unlock: streak >= 14
}

];

badges.forEach(function(badge){

if(badge.unlock){
unlockedBadges.push(badge.icon + " " + badge.name);
}

if(grid){

let card = document.createElement("div");
card.className="badge-card";

let statusText="";

if(!badge.unlock){
card.classList.add("locked");
statusText="<p class='locked-text'>🔒 Locked</p>";
}
else{
statusText="<p class='unlocked'>Unlocked ✔</p>";
}

card.innerHTML=`
<div class="badge-icon">${badge.icon}</div>
<div class="badge-name">${badge.name}</div>
<div class="badge-desc">${badge.desc}</div>
${statusText}
`;

grid.appendChild(card);

}

});

if(list){

list.innerHTML="";

if(unlockedBadges.length===0){
list.innerHTML="<li>No badges yet</li>";
}
else{

unlockedBadges.forEach(function(b){
list.innerHTML += "<li>"+b+"</li>";
});

}

}

}
function saveTank(){

let tank = parseInt(document.getElementById("tankSize").value);

if(!tank){
alert("Enter valid tank capacity");
return;
}

localStorage.setItem("tankQuantity", tank);

alert("Tank capacity saved!");

window.location="home.html";

}

function highlightTip(){

let tips = document.querySelectorAll(".tip");

if(tips.length === 0) return;

let total = parseInt(localStorage.getItem("waterTotal")) || 0;
let tankCapacity = parseInt(localStorage.getItem("tankQuantity")) || 100;

let usagePercent = (total / tankCapacity) * 100;

let tipIndex = 0;

/* choose tip based on usage */

if(usagePercent < 20){
tipIndex = 0;
}
else if(usagePercent < 40){
tipIndex = 1;
}
else if(usagePercent < 60){
tipIndex = 2;
}
else if(usagePercent < 80){
tipIndex = 3;
}
else{
tipIndex = 4;
}

tips[tipIndex].classList.add("active");}
function loadProfile(){

document.getElementById("name").value =
localStorage.getItem("name") || "";

document.getElementById("contact").value =
localStorage.getItem("contact") || "";

document.getElementById("email").value =
localStorage.getItem("email") || "";

document.getElementById("address").value =
localStorage.getItem("address") || "";

document.getElementById("family").value =
localStorage.getItem("family") || "";

document.getElementById("tankQuantity").value =
localStorage.getItem("tankQuantity") || "";

document.getElementById("refill").value =
localStorage.getItem("refill") || "";

document.getElementById("tankType").value =
localStorage.getItem("tankType") || "";

}
function enableEdit(){

let inputs=document.querySelectorAll(".profile-details input");

inputs.forEach(i=>{
i.disabled=false;
});

document.getElementById("saveBtn").style.display="block";

}
function saveProfile(){

localStorage.setItem("profileName",document.getElementById("name").value);
localStorage.setItem("profileContact",document.getElementById("contact").value);
localStorage.setItem("profileEmail",document.getElementById("email").value);
localStorage.setItem("profileFamily",document.getElementById("family").value);
localStorage.setItem("tankQuantity",document.getElementById("tankQuantity").value);
localStorage.setItem("refill",document.getElementById("refill").value);
localStorage.setItem("location",document.getElementById("location").value);
localStorage.setItem("language",document.getElementById("language").value);
localStorage.setItem("subscriptions",document.getElementById("subscriptions").value);

alert("Profile Updated");

location.reload();

}
function uploadPhoto(){

let file = document.getElementById("photoUpload").files[0];

let reader = new FileReader();

reader.onload = function(e){

document.getElementById("profilePic").src = e.target.result;

localStorage.setItem("profilePhoto", e.target.result);

};

reader.readAsDataURL(file);
}
function removePhoto(){
document.getElementById("profilePic").src="default.png";
localStorage.removeItem("profilePhoto");}
function displayProfile(){

document.getElementById("profileName").innerText =
localStorage.getItem("profileName") || "User";

document.getElementById("profileEmail").innerText =
localStorage.getItem("profileEmail") || "";

document.getElementById("familyDisplay").innerText =
localStorage.getItem("profileFamily") || "-";

document.getElementById("tankDisplay").innerText =
(localStorage.getItem("tankQuantity") || "-") + " L";

document.getElementById("refillDisplay").innerText =
localStorage.getItem("refill") || "-";

}
function saveDownload(reportName){

let downloads = JSON.parse(localStorage.getItem("downloads")) || [];

downloads.push({
name: reportName,
date: new Date().toLocaleDateString()
});

localStorage.setItem("downloads", JSON.stringify(downloads));

}
function loadDownloads(){

let list = document.getElementById("downloadList");

if(!list) return;

let downloads = JSON.parse(localStorage.getItem("downloads")) || [];

list.innerHTML="";

if(downloads.length === 0){

list.innerHTML = `
<tr>
<td colspan="3">No reports downloaded yet</td>
</tr>
`;

return;
}

downloads.forEach(function(report,index){

let row=document.createElement("tr");

row.innerHTML=`
<td>${report.name}</td>
<td>${report.date}</td>
<td><button onclick="viewReport(${index})">👁 View</button></td>
`;

list.appendChild(row);

});

}
function downloadReport(){

let history = JSON.parse(localStorage.getItem("history")) || [];

if(history.length === 0){
alert("No data to download. Please log water usage first.");
return;
}

let csv = "Date,Bathing,Cooking,Washing,Drinking,Cleaning,Total\n";

history.forEach(function(log){

csv += log.date + "," +
log.bathing + "," +
log.cooking + "," +
log.washing + "," +
log.drinking + "," +
log.cleaning + "," +
log.total + "\n";

});

let blob = new Blob([csv], {type:"text/csv"});

let url = window.URL.createObjectURL(blob);

let a = document.createElement("a");

let fileName = "water_report_" + new Date().toLocaleDateString() + ".csv";

a.href = url;
a.download = fileName;

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

saveDownload(fileName);

alert("Report downloaded successfully!");

}
function logout(){

localStorage.removeItem("username");
localStorage.removeItem("password");

window.location="index.html";

}
function clearCache(){

localStorage.clear();

alert("Cache Cleared");

location.reload();

}
function downloadPDF(){

const { jsPDF } = window.jspdf;

let doc = new jsPDF();

doc.text("Water Usage Report",20,20);

/* convert PDF to base64 */

let pdfData = doc.output("dataurlstring");

let downloads = JSON.parse(localStorage.getItem("downloads")) || [];

downloads.push({
name:"Water_Report.pdf",
date:new Date().toLocaleDateString(),
file: pdfData
});

localStorage.setItem("downloads", JSON.stringify(downloads));

doc.save("Water_Report.pdf");

}
function viewReport(index){

let downloads = JSON.parse(localStorage.getItem("downloads")) || [];

let report = downloads[index];

if(report && report.file){

window.open(report.file, "_blank");

}else{

alert("Report cannot be opened");

}

}

window.onload=function(){

let total = parseInt(localStorage.getItem("waterTotal")) || 0;
let tankCapacity = parseInt(localStorage.getItem("tankQuantity")) || 100;

if(document.getElementById("userName")){
document.getElementById("userName").innerText =
localStorage.getItem("username");
}

if(document.getElementById("total")){
document.getElementById("total").innerText = total;
}

if(document.getElementById("remaining")){
document.getElementById("remaining").innerText =
(tankCapacity - total) + " L";
}

/* PROFILE FIELDS */

if(document.getElementById("name")){
document.getElementById("name").value =
localStorage.getItem("name") || "";
}

if(document.getElementById("contact")){
document.getElementById("contact").value =
localStorage.getItem("contact") || "";
}

if(document.getElementById("email")){
document.getElementById("email").value =
localStorage.getItem("email") || "";
}

if(document.getElementById("family")){
document.getElementById("family").value =
localStorage.getItem("family") || "";
}

if(document.getElementById("tankQuantity")){
document.getElementById("tankQuantity").value =
localStorage.getItem("tankQuantity") || "";
}

if(document.getElementById("refill")){
document.getElementById("refill").value =
localStorage.getItem("refill") || "";
}
if(window.location.pathname.includes("downloads.html")){
loadDownloads();
}
function goToKnowMore(){
    window.location.href = "knowmore.html";
}
/* LOAD FEATURES */

updateProgress();
updateBadges();
updateStreak();
loadLog();
loadCharts();
loadBadges();
updateTank();
highlightTip();
loadProfile();
displayProfile();
saveDownload();
loadDownloads();
downloadPDF();

};