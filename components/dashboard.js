const dashIcons = {
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
  heat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 8v8M12 8v8M15 8v8"/></svg>',
  fan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2"/><path d="M12 10V4M13.7 13l5 3M10.3 13l-5 3"/></svg>',
  power:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>',
  cover:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 8h16M4 12h16M4 16h16"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  lockOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/></svg>',
  door:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V3h12v18M4 21h16"/><circle cx="13" cy="12" r="1"/></svg>',
  humidity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>',
  gauge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1"/></svg>',
  temp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13V5a2 2 0 1 1 4 0v8a4 4 0 1 1-4 0z"/><path d="M12 9v6"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5v14L8 12zM5 5v14"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5v14l11-7zM19 5v14"/></svg>'
};
const dashTempScale = [
  {max:0,color:'#FFFFFF'},{max:5,color:'#E6F7FF'},{max:10,color:'#BFEFFF'},
  {max:14,color:'#5AA9FF'},{max:16,color:'#FFF3A0'},{max:18,color:'#FFD54A'},
  {max:21,color:'#66BB6A'},{max:23,color:'#B8860B'},{max:26,color:'#FF9800'},
  {max:30,color:'#F44336'},{max:35,color:'#C99CFF'},{max:Infinity,color:'#8E44AD'}
];
function dashEntity(id){
  return entities.find(e => e.id === id);
}
function dashRefresh(){
  if(typeof renderControl === 'function') renderControl();
}
function dashPct(value,min,max){
  return (value - min) / (max - min) * 100;
}
function dashSliderHtml(e){
  const pct = dashPct(e.value,e.min,e.max);
  return `<div class="slider ${e.right?'right':''}">
    <button class="slider-icon" onclick="moreInfo('${e.id}')">${dashIcons[e.icon] || dashIcons.gauge}</button>
    <span class="slider-sep"></span>
    <div class="slider-field" style="--value:${pct}%">
      <div class="slider-track"></div>
      <div class="slider-thumb"></div>
      <input type="range" class="slider-range" data-id="${e.id}" min="${e.min}" max="${e.max}" step="${e.step}" value="${e.value}" oninput="dashSliderRange(this)">
      <input type="number" class="slider-value" data-id="${e.id}" min="${e.min}" max="${e.max}" step="${e.step}" value="${e.value}" oninput="dashSliderNumber(this)">
    </div>
  </div>`;
}
function dashSliderRange(input){
  const field = input.closest('.slider-field');
  field.querySelector('.slider-value').value = input.value;
  field.style.setProperty('--value',dashPct(Number(input.value),Number(input.min),Number(input.max)) + '%');
  const e = dashEntity(input.dataset.id);
  if(e) e.value = Number(input.value);
}
function dashSliderNumber(input){
  if(input.value === '') return;
  let value = Number(input.value);
  if(Number.isNaN(value)) return;
  const field = input.closest('.slider-field');
  const range = field.querySelector('.slider-range');
  value = Math.min(Number(range.max),Math.max(Number(range.min),value));
  range.value = value;
  input.value = value;
  field.style.setProperty('--value',dashPct(value,Number(range.min),Number(range.max)) + '%');
  const e = dashEntity(input.dataset.id);
  if(e) e.value = value;
}
function dashClimateHtml(e){
  const pct = dashPct(e.target,e.min,e.max);
  return `<div class="climate ${e.on?'on':''}">
    <button class="climate-icon" onclick="moreInfo('${e.id}')">${dashIcons.heat}</button>
    <span class="climate-sep"></span>
    <button class="climate-power" onclick="dashClimatePower('${e.id}')">${dashIcons.power}</button>
    <span class="climate-sep"></span>
    <div class="climate-field" style="--value:${pct}%">
      <div class="climate-track"></div>
      <div class="climate-thumb"></div>
      <input type="range" class="climate-range" data-id="${e.id}" min="${e.min}" max="${e.max}" step="${e.step}" value="${e.target}" oninput="dashClimateRange(this)">
      <span class="climate-ist">IST ${e.actual.toFixed(1)}</span>
      <div class="climate-soll-group"><span>SOLL</span>
        <input type="number" class="climate-soll" data-id="${e.id}" min="${e.min}" max="${e.max}" step="${e.step}" value="${e.target}" oninput="dashClimateNumber(this)">
      </div>
    </div>
  </div>`;
}
function dashClimatePower(id){
  const e = dashEntity(id);
  if(e){ e.on = !e.on; dashRefresh(); }
}
function dashClimateRange(input){
  const field = input.closest('.climate-field');
  field.querySelector('.climate-soll').value = input.value;
  field.style.setProperty('--value',dashPct(Number(input.value),Number(input.min),Number(input.max)) + '%');
  const e = dashEntity(input.dataset.id);
  if(e) e.target = Number(input.value);
}
function dashClimateNumber(input){
  if(input.value === '') return;
  let value = Number(input.value);
  if(Number.isNaN(value)) return;
  const field = input.closest('.climate-field');
  const range = field.querySelector('.climate-range');
  value = Math.min(Number(range.max),Math.max(Number(range.min),value));
  range.value = value;
  input.value = value;
  field.style.setProperty('--value',dashPct(value,Number(range.min),Number(range.max)) + '%');
  const e = dashEntity(input.dataset.id);
  if(e) e.target = value;
}
function dashCoverHtml(e){
  const closed = e.position;
  return `<div class="cover" data-cover="${e.id}" data-name="${e.name}" style="--closed:${closed}%">
    <button class="cover-icon" onclick="moreInfo('${e.id}')">${dashIcons.cover}</button>
    <span class="cover-sep"></span>
    <button class="cover-close ${closed===100?'active':''}" onclick="dashCoverSet('${e.id}',100)">ZU</button>
    <span class="cover-sep"></span>
    <div class="cover-field" data-cover="${e.id}" onpointerdown="dashCoverPointerDown(event)" onpointermove="dashCoverPointerMove(event)">
      <div class="cover-track"></div>
      <div class="cover-thumb ${closed===0||closed===100?'hidden':''}"></div>
    </div>
    <span class="cover-sep"></span>
    <div class="cover-actions">
      <button class="cover-action cover-open ${closed===0?'active':''}" onclick="dashCoverSet('${e.id}',0)">AUF</button>
      <button class="cover-action cover-summer ${closed===87?'active':''}" onclick="dashCoverSet('${e.id}',87)">SOMMER</button>
    </div>
  </div>`;
}
function dashCoverSet(id,closed){
  const e = dashEntity(id);
  if(e) e.position = closed;
  const root = document.querySelector(`.cover[data-cover="${id}"]`);
  if(!root) return;
  root.style.setProperty('--closed',closed + '%');
  root.querySelector('.cover-thumb').classList.toggle('hidden',closed === 0 || closed === 100);
  root.querySelector('.cover-close').classList.toggle('active',closed === 100);
  root.querySelector('.cover-open').classList.toggle('active',closed === 0);
  root.querySelector('.cover-summer').classList.toggle('active',closed === 87);
}
function dashCoverFromEvent(field,event){
  const rect = field.getBoundingClientRect();
  const ratio = Math.min(1,Math.max(0,(event.clientY - rect.top) / rect.height));
  dashCoverSet(field.dataset.cover,Math.round(ratio * 100));
}
function dashCoverPointerDown(event){
  const field = event.currentTarget;
  field.setPointerCapture(event.pointerId);
  dashCoverFromEvent(field,event);
}
function dashCoverPointerMove(event){
  if(event.currentTarget.hasPointerCapture(event.pointerId)) dashCoverFromEvent(event.currentTarget,event);
}
function dashLockHtml(e){
  return `<div class="lock">
    <button class="lock-icon" onclick="moreInfo('${e.id}')">${dashIcons.lock}</button>
    <span class="lock-sep"></span>
    <button class="lock-toggle ${e.locked?'locked':''}" onclick="dashToggleLock('${e.id}')">${e.locked?dashIcons.lock:dashIcons.lockOpen}</button>
    <span class="lock-sep"></span>
    <button class="lock-door ${e.doorOpen?'open':''}" onclick="dashOpenDoor('${e.id}')">${dashIcons.door}</button>
  </div>`;
}
function dashToggleLock(id){
  const e = dashEntity(id);
  if(e){ e.locked = !e.locked; dashRefresh(); }
}
function dashOpenDoor(id){
  const e = dashEntity(id);
  if(e){ e.doorOpen = true; dashRefresh(); }
}
function dashMediaHtml(e){
  const track = e.tracks[e.trackIndex || 0];
  const playing = e.playing !== false;
  const volume = e.volume === undefined ? 65 : e.volume;
  return `<div class="media" style="--volume:${volume}%">
    <button class="media-cover" style="background:${track.cover}" onclick="moreInfo('${e.id}')">${track.short}</button>
    <span class="media-sep"></span>
    <div class="media-right">
      <div class="media-row">
        <div class="media-text">
          <div class="media-album">${track.title}</div>
          <div class="media-artist">${track.artist} — ${track.album}</div>
        </div>
        <button class="media-play ${playing?'playing':''}" onclick="dashMediaPlay('${e.id}')">${playing?dashIcons.pause:dashIcons.play}</button>
      </div>
      <div class="media-row">
        <button class="media-prev" onclick="dashMediaTrack('${e.id}',-1)">${dashIcons.prev}</button>
        <button class="media-next" onclick="dashMediaTrack('${e.id}',1)">${dashIcons.next}</button>
        <div class="media-volume">
          <div class="media-volume-track"></div>
          <div class="media-volume-thumb"></div>
          <span class="media-volume-value">${volume} %</span>
          <input type="range" class="media-range" data-id="${e.id}" min="0" max="100" value="${volume}" oninput="dashMediaVolume(this)">
        </div>
      </div>
    </div>
  </div>`;
}
function dashMediaPlay(id){
  const e = dashEntity(id);
  if(e){ e.playing = !(e.playing !== false); dashRefresh(); }
}
function dashMediaTrack(id,delta){
  const e = dashEntity(id);
  if(!e) return;
  e.trackIndex = ((e.trackIndex || 0) + delta + e.tracks.length) % e.tracks.length;
  dashRefresh();
}
function dashMediaVolume(input){
  const e = dashEntity(input.dataset.id);
  if(!e) return;
  e.volume = Number(input.value);
  const root = input.closest('.media');
  root.style.setProperty('--volume',e.volume + '%');
  root.querySelector('.media-volume-value').textContent = `${e.volume} %`;
}
function dashSensorHtml(e){
  return `<div class="sensor">
    <div class="sensor-main">
      <button class="sensor-icon" onclick="moreInfo('${e.id}')">${dashIcons.gauge}</button>
      <span class="sensor-name">${e.name}</span>
    </div>
    <div class="sensor-value"><span class="sensor-value-text">${e.value}</span><div class="sensor-value-line"></div></div>
    <div class="sensor-cap"></div>
  </div>`;
}
function dashColorForTemp(temp){
  for(const entry of dashTempScale){
    if(temp < entry.max) return entry.color;
  }
  return dashTempScale[dashTempScale.length - 1].color;
}
function dashTemperatureHtml(e){
  const color = dashColorForTemp(e.temp);
  return `<div class="temp-sensor" style="--temp:${color}">
    <div class="temp-main">
      <button class="temp-icon" onclick="moreInfo('${e.id}')">${dashIcons.temp}</button>
      <span class="temp-name">${e.name}</span>
    </div>
    <div class="temp-value"><span class="temp-value-text">${e.temp} °C</span><div class="temp-value-line"></div></div>
    <div class="temp-cap"></div>
  </div>`;
}
function dashColorForHumidity(value){
  if(value < 30) return '#F44336';
  if(value < 40) return '#FFD54A';
  if(value < 45) return '#B9F6CA';
  if(value <= 60) return '#66BB6A';
  if(value <= 70) return '#4DB6AC';
  return '#5AA9FF';
}
function dashHumidityHtml(e){
  const color = dashColorForHumidity(e.value);
  if(e.caps){
    return `<div class="humidity-sensor with-caps" style="--humidity:${color};--value:${e.value}%">
      <button class="humidity-icon" onclick="moreInfo('${e.id}')">${dashIcons.humidity}</button>
      <div class="humidity-center">
        <div class="humidity-top">
          <div class="humidity-main"><span class="humidity-name">${e.name}</span></div>
          <div class="humidity-value"><span class="humidity-value-text">${e.value} %</span></div>
        </div>
        <div class="humidity-slider" aria-hidden="true"><div class="humidity-slider-fill"></div><div class="humidity-slider-thumb"></div></div>
      </div>
      <div class="humidity-cap"></div>
    </div>`;
  }
  return `<div class="humidity-sensor no-caps" style="--humidity:${color};--value:${e.value}%">
    <div class="humidity-top">
      <div class="humidity-main">
        <button class="humidity-icon" onclick="moreInfo('${e.id}')">${dashIcons.humidity}</button>
        <span class="humidity-name">${e.name}</span>
      </div>
      <div class="humidity-value"><span class="humidity-value-text">${e.value} %</span></div>
    </div>
    <div class="humidity-slider" aria-hidden="true"><div class="humidity-slider-fill"></div><div class="humidity-slider-thumb"></div></div>
  </div>`;
}
function dashSliderSensorHtml(e){
  if(e.caps){
    return `<div class="slider-sensor with-caps" style="--value:${e.value}%">
      <button class="slider-sensor-icon" onclick="moreInfo('${e.id}')">${dashIcons.gauge}</button>
      <div class="slider-sensor-center">
        <div class="slider-sensor-top">
          <div class="slider-sensor-main"><span class="slider-sensor-name">${e.name}</span></div>
          <div class="slider-sensor-value"><span class="slider-sensor-value-text">${e.value} %</span></div>
        </div>
        <div class="slider-sensor-slider" aria-hidden="true"><div class="slider-sensor-fill"></div><div class="slider-sensor-thumb"></div></div>
      </div>
      <div class="slider-sensor-cap"></div>
    </div>`;
  }
  return `<div class="slider-sensor no-caps" style="--value:${e.value}%">
    <div class="slider-sensor-top">
      <div class="slider-sensor-main">
        <button class="slider-sensor-icon" onclick="moreInfo('${e.id}')">${dashIcons.gauge}</button>
        <span class="slider-sensor-name">${e.name}</span>
      </div>
      <div class="slider-sensor-value"><span class="slider-sensor-value-text">${e.value} %</span></div>
    </div>
    <div class="slider-sensor-slider" aria-hidden="true"><div class="slider-sensor-fill"></div><div class="slider-sensor-thumb"></div></div>
  </div>`;
}
function dashBinaryHtml(e){
  const color = e.on ? '#CC99CC' : '#DDA15E';
  const label = e.on ? 'EIN' : 'AUS';
  return `<div class="binary-sensor" style="--state:${color}">
    <div class="binary-main">
      <div class="binary-label">
        <button class="binary-icon" onclick="moreInfo('${e.id}')">${dashIcons.power}</button>
        <span class="binary-name">${e.name}</span>
      </div>
      <div class="binary-separator"></div>
      <div class="binary-free"></div>
    </div>
    <div class="binary-value"><span class="binary-value-text">${label}</span><div class="binary-value-line"></div></div>
    <div class="binary-cap"></div>
  </div>`;
}
function dashboardComponentHtml(e){
  switch(e.component){
    case 'slider': return dashSliderHtml(e);
    case 'climate': return dashClimateHtml(e);
    case 'cover': return dashCoverHtml(e);
    case 'lock': return dashLockHtml(e);
    case 'media': return dashMediaHtml(e);
    case 'sensor': return dashSensorHtml(e);
    case 'temperature': return dashTemperatureHtml(e);
    case 'humidity': return dashHumidityHtml(e);
    case 'slider-sensor': return dashSliderSensorHtml(e);
    case 'binary': return dashBinaryHtml(e);
    default: return '';
  }
}
