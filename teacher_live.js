async function loadStats(){
const students = await supabase.from('profiles').select('*',{count:'exact'});
const mats = await supabase.from('materials').select('*',{count:'exact'});
const vids = await supabase.from('videos').select('*',{count:'exact'});
const sch = await supabase.from('schedule').select('*',{count:'exact'});

document.getElementById('content').innerHTML = `
<div class='card glass'>👨‍🎓 الطلاب<br><b>${students.count}</b></div>
<div class='card glass'>📘 الملازم<br><b>${mats.count}</b></div>
<div class='card glass'>🎥 الفيديوهات<br><b>${vids.count}</b></div>
<div class='card glass'>📅 الدروس<br><b>${sch.count}</b></div>`;

drawChart([students.count,mats.count,vids.count,sch.count]);
}

function drawChart(data){
new Chart(document.getElementById('chart'),{
type:'bar',
data:{labels:['طلاب','ملازم','فيديو','دروس'],datasets:[{data}]}
});
}

loadStats();