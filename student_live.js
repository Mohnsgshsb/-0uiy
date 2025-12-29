async function loadStats(){
const user = (await supabase.auth.getUser()).data.user;
const profile = await supabase.from('profiles').select('*').eq('id',user.id).single();

const mats = await supabase.from('materials').select('*',{count:'exact'}).eq('stage',profile.data.stage);
const vids = await supabase.from('videos').select('*',{count:'exact'}).eq('stage',profile.data.stage);
const sch = await supabase.from('schedule').select('*',{count:'exact'}).eq('stage',profile.data.stage);

document.getElementById('content').innerHTML = `
<div class='card glass'>📘 ملازمي<br><b>${mats.count}</b></div>
<div class='card glass'>🎥 فيديوهاتي<br><b>${vids.count}</b></div>
<div class='card glass'>📅 دروسي<br><b>${sch.count}</b></div>`;
}

loadStats();