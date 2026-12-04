async function loadCV(){
  const r=await fetch('cv-data.json'); const d=await r.json();
  const set=(id,v)=>document.getElementById(id).textContent=v||'';
  set('name',d.name);set('headline',d.headline);set('location',d.location);set('intro',d.intro);set('footerName',d.name);
  set('updated',new Date().toLocaleDateString(undefined,{year:'numeric',month:'long'}));
  const linkHTML=Object.entries(d.links||{}).filter(([k,v])=>v).map(([k,v])=>`<a href="${v}" target="_blank" rel="noopener">${k[0].toUpperCase()+k.slice(1)} ↗</a>`).join('');
  document.getElementById('links').innerHTML=linkHTML;
  document.getElementById('contactLinks').innerHTML=linkHTML;
  const tags=(id,arr)=>document.getElementById(id).innerHTML=(arr||[]).map(x=>`<li>${x}</li>`).join('');
  tags('interests',d.research_interests);tags('methods',d.methods);tags('tools',d.tools);
  document.getElementById('experienceList').innerHTML=(d.experience||[]).map(x=>`<article class="entry"><div class="meta">${x.dates||''} · ${x.location||''}</div><h3>${x.organization}</h3><div class="role">${x.role||''}</div><p>${x.description||''}</p><ul>${(x.highlights||[]).map(y=>`<li>${y}</li>`).join('')}</ul></article>`).join('');
  document.getElementById('educationList').innerHTML=(d.education||[]).map(x=>`<article class="entry"><div class="meta">${x.dates||''}</div><h3>${x.institution}</h3><div class="role">${x.degree} · ${x.field||''}</div><p>${x.details||''}</p></article>`).join('');
  document.getElementById('projectsList').innerHTML=(d.selected_work||[]).map(x=>`<article class="project"><div class="meta">${x.type||''}</div><h3>${x.title}</h3><p>${x.description||''}</p><p>${x.details||''}</p></article>`).join('');
  const pubs=(d.publications||[]).map(x=>`<p>${x}</p>`).join('');
  const talks=(d.talks||[]).map(x=>`<p>${x}</p>`).join('');
  document.getElementById('outputsList').innerHTML=(pubs||talks)?pubs+talks:'<p>Publications and presentations can be added here.</p>';
  document.getElementById('teachingList').innerHTML=(d.teaching||[]).map(x=>`<p>${x}</p>`).join('');
  tags('languagesList',d.languages);
  document.getElementById('identifiersList').innerHTML=(d.identifiers||[]).map(x=>`<p>${x}</p>`).join('');
}
document.getElementById('printBtn').addEventListener('click',()=>window.print());
loadCV().catch(()=>console.error('Could not load cv-data.json'));
