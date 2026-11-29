const KEY='tv-ecuador-max-content-v3';
const CHANNELS=[
 {name:'Ecuavisa',type:'tv',url:'https://www.ecuavisa.com/envivo',image:'',favorite:false},
 {name:'Teleamazonas',type:'tv',url:'https://www.teleamazonas.com/',image:'',favorite:false},
 {name:'TC Televisión',type:'tv',url:'https://www.tctelevision.com/',image:'',favorite:false},
 {name:'RTS',type:'tv',url:'https://www.rts.com.ec/',image:'',favorite:false},
 {name:'Gamavisión',type:'tv',url:'https://www.gamavision.com.ec/',image:'',favorite:false},
 {name:'Ecuador TV',type:'tv',url:'https://www.ecuadortv.ec/',image:'',favorite:false},
 {name:'TVC',type:'tv',url:'https://www.tvc.com.ec/',image:'',favorite:false},
 {name:'Oromar Televisión',type:'tv',url:'https://oromartv.com/',image:'',favorite:false},
 {name:'RTU Televisión',type:'tv',url:'https://canalrtu.tv/',image:'',favorite:false}
].map((x,i)=>({...x,id:'ecu-channel-'+i}));
const PUBLIC_MOVIES=[
 {name:'Películas clásicas de dominio público',description:'Catálogo gratuito de clásicos; verifica la licencia de cada título en su ficha.',url:'https://archivewatch.org/'},
 {name:'Cine clásico gratuito',description:'Películas clásicas de dominio público y archivo.',url:'https://www.silverscrin.com/'},
 {name:'Archivo de películas',description:'Explora la colección de cine del Internet Archive y las condiciones de cada obra.',url:'https://archive.org/details/movies'}
];
const old=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('tv-ecuador-max-content-v2')||localStorage.getItem('tv-ecuador-max-content-v1')||'[]');
// Replace the old preloaded channel set with the requested nine. Keep saved movie items.
let items=[...CHANNELS,...old.filter(x=>x.type==='movie'&&!CHANNELS.some(c=>c.name===x.name))];
localStorage.setItem(KEY,JSON.stringify(items));
let page='tv',hls=null;
const video=document.querySelector('#video'),emptyPlayer=document.querySelector('#emptyPlayer'),cards=document.querySelector('#cards'),emptyList=document.querySelector('#emptyList'),search=document.querySelector('#search'),dialog=document.querySelector('#addDialog');
function save(){localStorage.setItem(KEY,JSON.stringify(items));render()}
function stop(){if(hls){hls.destroy();hls=null}video.pause();video.removeAttribute('src');video.load();video.style.display='none';emptyPlayer.style.display='grid'}
function play(item){
 const url=item.url||'';
 if(!/\.(m3u8|mp4|webm)(\?|$)/i.test(url)){window.open(url,'_blank','noopener');return}
 stop();video.style.display='block';emptyPlayer.style.display='none';document.querySelector('#nowTitle').textContent=item.name;document.querySelector('#nowSub').textContent=item.type==='tv'?'Canal en vivo':'Película / video';
 if(/\.m3u8($|\?)/i.test(url)&&window.Hls&&Hls.isSupported()){hls=new Hls({enableWorker:true,lowLatencyMode:false,backBufferLength:30,maxBufferLength:45});hls.loadSource(url);hls.attachMedia(video);hls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}));hls.on(Hls.Events.ERROR,(_,d)=>{if(d.fatal){document.querySelector('#nowSub').textContent='Señal no disponible; abre el sitio oficial desde la tarjeta.';hls?.recoverMediaError()}})}else{video.src=url;video.play().catch(()=>{})}
 document.querySelector('#playerSection').scrollIntoView({behavior:'smooth'})
}
function render(){
 const filtered=page==='movies'?[]:items.filter(i=>page==='favorites'?i.favorite:i.type==='tv').filter(i=>i.name.toLowerCase().includes(search.value.toLowerCase()));
 cards.innerHTML='';
 if(page==='movies'){
  const movieFiltered=PUBLIC_MOVIES.filter(m=>(m.name+' '+m.description).toLowerCase().includes(search.value.toLowerCase()));
  movieFiltered.forEach(m=>{const c=document.createElement('article');c.className='card';const poster=document.createElement('div');poster.className='poster';poster.textContent='🎬';const info=document.createElement('div');info.className='cardInfo';const title=document.createElement('h3');title.textContent=m.name;const small=document.createElement('small');small.textContent=m.description;const actions=document.createElement('div');actions.className='cardActions';const watch=document.createElement('button');watch.textContent='▶ Explorar';watch.onclick=()=>window.open(m.url,'_blank','noopener');actions.append(watch);info.append(title,small,actions);c.append(poster,info);cards.append(c)});
 } else filtered.forEach(i=>{const c=document.createElement('article');c.className='card';const poster=document.createElement('div');poster.className='poster';poster.textContent='📺';const info=document.createElement('div');info.className='cardInfo';const title=document.createElement('h3');title.textContent=i.name;const small=document.createElement('small');small.textContent='Canal ecuatoriano · Abrir sitio oficial';const actions=document.createElement('div');actions.className='cardActions';const watch=document.createElement('button');watch.textContent='▶ Ver canal';watch.onclick=e=>{e.stopPropagation();play(i)};const fav=document.createElement('button');fav.textContent=i.favorite?'★ Favorito':'☆ Favorito';fav.onclick=e=>{e.stopPropagation();i.favorite=!i.favorite;save()};actions.append(watch,fav);info.append(title,small,actions);c.append(poster,info);c.onclick=()=>play(i);cards.append(c)});
 emptyList.style.display=(page==='movies'?PUBLIC_MOVIES.filter(m=>(m.name+' '+m.description).toLowerCase().includes(search.value.toLowerCase())).length:filtered.length)?'none':'block';
 document.querySelector('#sectionTitle').textContent=page==='movies'?'Películas gratuitas y legales':page==='favorites'?'Tus favoritos':'Canales ecuatorianos';
 document.querySelector('#sectionDesc').textContent=page==='movies'?'Catálogos de cine clásico gratuito. No se incluyen enlaces pirateados a estrenos recientes.':page==='favorites'?'Acceso rápido a canales guardados.':'Solo los nueve canales ecuatorianos seleccionados.';
}
function parseM3U(text){const lines=text.split(/\r?\n/);let parsed=[],name='',group='';for(const raw of lines){const line=raw.trim();if(!line)continue;if(line.startsWith('#EXTINF')){const comma=line.lastIndexOf(',');name=comma>=0?line.slice(comma+1).trim():'Canal sin nombre';const g=line.match(/group-title="([^"]+)"/);group=g?.[1]||'';continue}if(line.startsWith('#'))continue;if(/^https?:\/\//i.test(line)){parsed.push({id:Date.now()+Math.random(),name:name||`Stream ${parsed.length+1}`,type:/movie|pel[ií]cula|film/i.test(group+' '+name)?'movie':'tv',url:line,image:'',favorite:false});name='';group=''}}return parsed}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{page=b.dataset.page;document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x===b));render()});
search.oninput=render;document.querySelector('#addBtn').onclick=()=>dialog.showModal();document.querySelector('#closeDialog').onclick=()=>dialog.close();
document.querySelector('#contentForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);items.unshift({id:Date.now(),name:f.get('name').trim(),type:f.get('type'),url:f.get('url').trim(),image:f.get('image').trim(),favorite:false});save();e.target.reset();dialog.close()};
document.querySelector('#importBtn').onclick=()=>document.querySelector('#playlistFile').click();
document.querySelector('#playlistFile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const text=await file.text();const imported=parseM3U(text);if(!imported.length){alert('No se encontraron enlaces HTTP en la lista.');return}items=[...imported.filter(i=>i.type==='movie'),...CHANNELS,...imported.filter(i=>i.type==='tv'&&!CHANNELS.some(c=>c.name.toLowerCase()===i.name.toLowerCase()))];save();alert(`Importados ${imported.length} contenidos. Los canales precargados se mantienen.`)}catch(err){alert('No se pudo leer el archivo M3U.')}e.target.value=''};
document.querySelector('#exportBtn').onclick=()=>{if(!items.length){alert('No hay canales o películas para exportar.');return}const out=['#EXTM3U',...items.flatMap(i=>[`#EXTINF:-1 group-title="${i.type==='movie'?'Películas':'TV Ecuador'}",${i.name}`,i.url])].join('\n');const blob=new Blob([out],{type:'audio/x-mpegurl'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tv-ecuador-max.m3u';a.click();URL.revokeObjectURL(a.href)};
document.querySelector('#jumpPlayer').onclick=()=>document.querySelector('#playerSection').scrollIntoView({behavior:'smooth'});document.querySelector('#fullscreen').onclick=()=>{const el=document.querySelector('.player');if(el.requestFullscreen)el.requestFullscreen();else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()};render();
