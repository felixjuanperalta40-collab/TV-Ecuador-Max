// TV ECUADOR MAX — reproductor de streams directos, sin YouTube ni redirecciones.
// Las URLs de streams son fuentes comunitarias públicas no verificadas; pueden caducar o no tener autorización del emisor.
const channels = [
 {name:'Ecuavisa',logo:'EC',sources:[
  {name:'Ecuavisa Guayaquil',url:'https://dai.google.com/linear/hls/event/GyPkTVDZSXGhpOvxPK7m2g/master.m3u8'},
  {name:'Ecuavisa Quito',url:'https://redirector.dps.live/hls-video/c54ac2799874375c81c1672abb700870537c5223/ecuavisa/ecuavisa.smil/playlist.m3u8'},
  {name:'Ecuavisa (alternativa)',url:'http://45.171.108.253:8888/ECUAVISA/index.m3u8'}]},
 {name:'Teleamazonas',logo:'TA',sources:[{name:'Teleamazonas HD',url:'https://teleamazonas-live.cdn.vustreams.com/live/fd4ab346-b4e3-4628-abf0-b5a1bc192428/live.isml/fd4ab346-b4e3-4628-abf0-b5a1bc192428.m3u8'},{name:'Teleamazonas (alternativa)',url:'http://45.171.108.253:8888/TELEAMAZONAS/index.m3u8'}]},
 {name:'TC Televisión',logo:'TC',sources:[{name:'TC Televisión',url:'http://45.171.108.253:8888/TC/index.m3u8'}]},
 {name:'RTS',logo:'RTS',sources:[{name:'RTS principal',url:'https://d2qsan2ut81n2k.cloudfront.net/live/72a3661e-1019-45f8-af10-af59f6ef6222/ts:abr.m3u8'}]},
 {name:'Gamavisión',logo:'GTV',sources:[{name:'Gamavisión',url:'https://stream.esradioecuador.com/hls/stream.m3u8'}]},
 {name:'Ecuador TV',logo:'ECTV',sources:[{name:'Ecuador TV',url:'https://samson.streamerr.co:8081/shogun/index.m3u8'},{name:'Ecuador TV (alternativa)',url:'http://45.224.97.181:9999/EcuadorTV/index.m3u8'}]},
 {name:'TVC',logo:'TVC',sources:[{name:'TVC',url:'https://d2qsan2ut81n2k.cloudfront.net/live/19e86940-42cc-485e-80f4-89ae27c69f1b/ts:abr.m3u8'}]},
 {name:'Oromar Televisión',logo:'OR',sources:[]},
 {name:'RTU',logo:'RTU',sources:[{name:'RTU',url:'https://video1.makrodigital.com/rtu/rtu/chunks.m3u8?nimblesessionid='}]},
 {name:'Telerama',logo:'TEL',sources:[{name:'Telerama',url:'https://play.once.net.ec/telerama/live.tv/538.m3u8'}]},
 {name:'Canela TV',logo:'CAN',sources:[]},
 {name:'Televicentro',logo:'TV',sources:[]},
 {name:'Manavisión',logo:'MAN',sources:[]},
 {name:'Majestad TV',logo:'MT',sources:[]},
 {name:'Unsión TV',logo:'UN',sources:[]},
 {name:'Ecotel TV',logo:'ECO',sources:[{name:'Ecotel TV',url:'https://ecoteltv.streamseguro.com:5443/LiveApp/streams/streaming.m3u8'}]},
 {name:'Canal Uno',logo:'C1',sources:[]},
 {name:'La Tele',logo:'LT',sources:[]},
 {name:'TV 3 La Troncal',logo:'TV3',sources:[]},
 {name:'Educa TV',logo:'EDU',sources:[{name:'Educa TV',url:'https://avm.ecuamedia.net/educatv/live/playlist.m3u8'}]},
 {name:'Durán TV',logo:'DT',sources:[{name:'Durán TV',url:'https://cloudvideo.servers10.com:8081/8074/index.m3u8'}]},
 {name:'Telecosta',logo:'TCO',sources:[{name:'Telecosta',url:'https://telecosta.botlife.app/memfs/6ba9dc9a-aff4-4e4e-9466-a9f0c714b60b.m3u8'}]},
 {name:'Telemar',logo:'TM',sources:[{name:'Telemar',url:'https://cloudpro.servidoresdestream.com:8081/8020/index.m3u8'}]},
 {name:'TVCisne',logo:'CIS',sources:[{name:'TVCisne',url:'https://video2.lhdserver.es/tvcisne/live.m3u8'}]},
 {name:'TV Color Canal 36',logo:'36',sources:[{name:'TV Color',url:'https://video.compuwebecuador.com:3067/live/tvcolorlive.m3u8'}]},
 {name:'TV Legislativa',logo:'LEG',sources:[{name:'TV Legislativa',url:'https://streamingav.asambleanacional.gob.ec/hls/stream.m3u8'}]},
 {name:'Hechos Ecuador',logo:'HE',sources:[{name:'Hechos Ecuador',url:'https://online.hechosecuador.com:5443/WebRTCApp/streams/hechosecuador.m3u8'}]},
 {name:'Señal Positiva TV',logo:'SP',sources:[{name:'Señal Positiva TV',url:'https://eu1.servers10.com:8081/8108/index.m3u8'}]},
 {name:'Sono Onda TV',logo:'SO',sources:[{name:'Sono Onda TV',url:'https://live.obslivestream.com/sonoondatv/index.m3u8'}]},
 {name:'EcuaMundo Radio TV',logo:'EM',sources:[{name:'EcuaMundo TV',url:'https://pacific.direcnode.com:3353/live/ecuamundotvlive.m3u8'}]},
 {name:'Imperio TV Canal 6',logo:'I6',sources:[{name:'Imperio TV',url:'https://live21.bozztv.com/akamaissh101/ssh101/imperiotvcanal6/playlist.m3u8'}]},
 {name:'TV Universal Ecuador',logo:'TU',sources:[{name:'TV Universal',url:'https://cdn.mycloudstream.io/hls/live/broadcast/uwcedjt2/index.m3u8'}]}
];
const grid=document.querySelector('#channelGrid'),player=document.querySelector('#player');let favorites=JSON.parse(localStorage.getItem('tvmax-favs')||'[]'),favoriteOnly=false,currentHls=null;
function stopPlayer(){if(currentHls){currentHls.destroy();currentHls=null;}player.innerHTML='';}
function card(c){const el=document.createElement('div');el.className='channelCard';el.innerHTML=`<div class="channelLogo">${c.logo}</div><div class="channelInfo"><b>${c.name}</b><small>${c.sources.length?c.sources.length+' señal(es) directa(s)':'No hay señal directa verificada'}</small></div><button class="star" aria-label="Favorito">${favorites.includes(c.name)?'★':'☆'}</button>`;el.addEventListener('click',e=>{if(e.target.closest('.star')){e.stopPropagation();favorites.includes(c.name)?favorites=favorites.filter(x=>x!==c.name):favorites.push(c.name);localStorage.setItem('tvmax-favs',JSON.stringify(favorites));render();return;}selectChannel(c);});return el;}
function render(){grid.innerHTML='';let list=channels.filter(c=>!favoriteOnly||favorites.includes(c.name));const term=(document.querySelector('#search').value||'').toLowerCase();list=list.filter(c=>c.name.toLowerCase().includes(term));list.forEach(c=>grid.appendChild(card(c)));}
function setName(n){document.querySelector('#playingName').textContent=n;}
function selectChannel(c){setName(c.name);stopPlayer();const sb=document.querySelector('#sourceButtons');sb.innerHTML='';if(!c.sources.length){player.innerHTML='<div class="emptyPlayer"><p>Este canal no tiene una señal directa compatible registrada. No se abre ninguna página externa.</p></div>';document.querySelector('#sourceLabel').textContent='Sin señal directa';}else{c.sources.forEach((s,i)=>{const b=document.createElement('button');b.className='sourceBtn'+(i===0?' active':'');b.textContent=s.name;b.onclick=()=>{sb.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');playSource(s,c.name);};sb.appendChild(b);});playSource(c.sources[0],c.name);}document.querySelector('#playerArea').scrollIntoView({behavior:'smooth',block:'center'});}
function playSource(s,n){stopPlayer();document.querySelector('#sourceLabel').textContent='Señal directa · '+s.name;const v=document.createElement('video');v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('crossorigin','anonymous');v.style.width='100%';v.style.height='100%';player.appendChild(v);if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=s.url;v.play().catch(()=>showPlayerError(v,s,n));}else if(window.Hls&&Hls.isSupported()){currentHls=new Hls({enableWorker:true,lowLatencyMode:true,maxBufferLength:30,backBufferLength:15,manifestLoadingTimeOut:12000,fragLoadingTimeOut:20000});currentHls.loadSource(s.url);currentHls.attachMedia(v);currentHls.on(Hls.Events.MANIFEST_PARSED,()=>v.play().catch(()=>showPlayerError(v,s,n)));currentHls.on(Hls.Events.ERROR,(event,data)=>{if(data.fatal){if(data.type===Hls.ErrorTypes.NETWORK_ERROR)currentHls.startLoad();else if(data.type===Hls.ErrorTypes.MEDIA_ERROR)currentHls.recoverMediaError();else showPlayerError(v,s,n);}});}else{v.src=s.url;v.play().catch(()=>showPlayerError(v,s,n));}}
function showPlayerError(v,s,n){if(v.parentElement){const err=document.createElement('div');err.className='streamError';err.innerHTML='<b>Señal no disponible</b><p>El stream puede estar fuera de línea, restringido o haber cambiado. No se abrirán páginas externas.</p><button class="sourceBtn">Reintentar</button>';err.querySelector('button').onclick=()=>playSource(s,n);player.appendChild(err);}}
function addDirectMoviesNote(){const m=document.querySelector('#moviePlayer');if(m)m.innerHTML='<div class="emptyPlayer"><div class="playBig">🎬</div><p>Catálogo preparado para películas con fuentes directas autorizadas (MP4/HLS). Aún no hay películas verificadas cargadas.</p></div>';}
document.querySelector('#search').addEventListener('input',render);document.querySelector('#browse').onclick=()=>document.querySelector('#tvView').scrollIntoView({behavior:'smooth'});document.querySelector('#favFilter').onclick=()=>{favoriteOnly=!favoriteOnly;document.querySelector('#favFilter').textContent=favoriteOnly?'★ Ver todos':'☆ Favoritos';render();};document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{const view=b.dataset.view;document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x===b));document.querySelector('#tvView').classList.toggle('hidden',view!=='tv');document.querySelector('#moviesView').classList.toggle('hidden',view!=='movies');document.querySelector('#playerArea').classList.toggle('hidden',view==='movies');if(view==='movies')addDirectMoviesNote();});document.querySelector('#fullscreen').onclick=()=>{const v=player.querySelector('video');if(v&&v.requestFullscreen)v.requestFullscreen();else if(player.requestFullscreen)player.requestFullscreen();};render();
