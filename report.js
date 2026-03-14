const tankLimit=135;
letuageHistory=JSON.parse(localStorage.getItem("usageHistory"))||[];
function calculateStats(){
    if(usageHistory.length==0) return;
    let total=usageHistory.reduce((a,b)=>a+b,0);
    let avg=Math.round(total/usageHistory.length);
    let best=Math.min(...usageHistory);
    let under=usageHistory.filter(u=>u <= tankLimit).length;
    document.getElementById("avg").textContent=avg+"L";
    document.getElementById("days").textContent=usageHistory.length;
    document.getElementById("best").textContent=best+"L";
    document.getElementById("under").textContent=under+"/"+ usageHistory.length;
}    
function drawChart(){
    const ctx=document.getElementById("usageChart");
    new Chart(ctx,{type:"line",data:{labels: usageHistory.map((_, i) => "Day " + (i + 1)),
            datasets: [{
                label: "Water Usage (L)",
                data: usageHistory,
                borderColor: "#2a7cff",
                backgroundColor: "rgba(42,124,255,0.2)",
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }});
}
window.onload = function () {
    calculateStats();

    if (usageHistory.length > 0) {
        drawChart();
    }
};