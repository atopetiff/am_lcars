const amDefaultColors = { color1: '#c69', color2: '#cc99cc', color3: '#99f', color4: '#99c' };
const amFontUrl = new URL('./Antonio.woff2', import.meta.url).href;
const amFontFace = `@font-face{font-family:'Antonio';src:url('${amFontUrl}') format('woff2');font-style:normal;font-display:swap}`;

function amEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function amInfo(card) {
  const entity = card._config.entity;
  const state = card._hass.states[entity.entity_id];
  const domain = entity.entity_id.split('.')[0];
  const attrs = state?.attributes || {};
  const active = ['on', 'playing', 'heat', 'locked', 'open'].includes(state?.state);
  const unavailable = !state || state.state === 'unavailable';
  const name = entity.name || attrs.friendly_name || entity.entity_id;
  const icon = entity.icon || attrs.icon || 'mdi:help';
  return { entity, state, domain, attrs, active, unavailable, name, icon };
}

function amDispatch(card, tapAction) {
  const entityId = card._config.entity.entity_id;
  card.dispatchEvent(new CustomEvent('hass-action', {
    bubbles: true,
    composed: true,
    detail: {
      config: { entity: entityId, tap_action: tapAction },
      action: 'tap'
    }
  }));
}

function amMoreInfo(card) {
  amDispatch(card, { action: 'more-info' });
}

function amCallService(card, service, data = {}) {
  amDispatch(card, {
    action: 'call-service',
    service,
    data: { entity_id: card._config.entity.entity_id, ...data }
  });
}

function amBindMoreInfo(card, selector) {
  const element = card.querySelector(selector);
  if (element) element.addEventListener('click', () => amMoreInfo(card));
}

const amTempScale = [
  { max: 0, color: '#FFFFFF' }, { max: 5, color: '#E6F7FF' }, { max: 10, color: '#BFEFFF' },
  { max: 14, color: '#5AA9FF' }, { max: 16, color: '#FFF3A0' }, { max: 18, color: '#FFD54A' },
  { max: 21, color: '#66BB6A' }, { max: 23, color: '#B8860B' }, { max: 26, color: '#FF9800' },
  { max: 30, color: '#F44336' }, { max: 35, color: '#C99CFF' }, { max: Infinity, color: '#8E44AD' }
];

function amColorForTemp(temp) {
  for (const entry of amTempScale) {
    if (temp < entry.max) return entry.color;
  }
  return amTempScale[amTempScale.length - 1].color;
}

function amColorForHumidity(value) {
  if (value < 30) return '#F44336';
  if (value < 40) return '#FFD54A';
  if (value < 45) return '#B9F6CA';
  if (value <= 60) return '#66BB6A';
  if (value <= 70) return '#4DB6AC';
  return '#5AA9FF';
}

const amComponentCss = `.slider{position:relative;display:flex;align-items:stretch;width:420px;height:45px;
  border-radius:22.5px;overflow:hidden;background:#000;color:#000;--active:#cc99cc;--inactive:#dda15e;}
.slider-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
.slider-icon svg{width:24px;height:24px;color:#000;}
.slider-sep{width:4px;flex-shrink:0;background:#000;}
.slider-field{flex:1;position:relative;background:var(--inactive);color:#000;min-width:0;}
.slider-track{position:absolute;inset:0;
  background:linear-gradient(to right,var(--active) 0%,var(--active) var(--value),var(--inactive) var(--value),var(--inactive) 100%);}
.slider-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
  background:#000;z-index:1;pointer-events:none;}
.slider-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
.slider-value{position:absolute;top:2px;left:12px;width:80px;height:18px;border:0;padding:0;
  background:transparent;color:#000;font-family:inherit;font-size:16px;font-weight:700;letter-spacing:1px;z-index:3;}
.slider-value::-webkit-outer-spin-button,.slider-value::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
.slider-value[type=number]{-moz-appearance:textfield;appearance:textfield;}
.slider.right{flex-direction:row-reverse;border-radius:22.5px;}
.slider,.slider *{color:#000;}

.climate{position:relative;display:flex;align-items:stretch;width:540px;height:45px;
  border-radius:22.5px;overflow:hidden;background:#000;color:#000;--active:#cc99cc;--inactive:#dda15e;}
.climate-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
.climate-icon svg{width:24px;height:24px;color:#000;}
.climate-sep{width:4px;flex-shrink:0;background:#000;}
.climate-power{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--inactive);color:#000;}
.climate.on .climate-power{background:var(--active);}
.climate-power svg{width:24px;height:24px;color:#000;}
.climate-field{flex:1;position:relative;background:var(--inactive);color:#000;min-width:0;}
.climate-track{position:absolute;inset:0;
  background:linear-gradient(to right,var(--active) 0%,var(--active) var(--value),var(--inactive) var(--value),var(--inactive) 100%);}
.climate-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
  background:#000;z-index:1;pointer-events:none;}
.climate-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
.climate-ist{position:absolute;top:2px;left:12px;z-index:3;color:#000;font-size:14px;
  font-weight:700;letter-spacing:1px;pointer-events:none;}
.climate-soll-group{position:absolute;top:2px;right:12px;z-index:3;display:flex;align-items:center;
  gap:8px;color:#000;font-size:14px;font-weight:700;letter-spacing:1px;pointer-events:none;}
.climate-soll{width:64px;height:18px;border:0;padding:0;background:transparent;color:#000;
  font-family:inherit;font-size:16px;font-weight:700;letter-spacing:1px;text-align:right;pointer-events:auto;}
.climate-soll::-webkit-outer-spin-button,.climate-soll::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
.climate-soll[type=number]{-moz-appearance:textfield;appearance:textfield;}
.climate,.climate *{color:#000;}

.cover{position:relative;display:flex;align-items:stretch;width:360px;height:94px;
  border-radius:22.5px 0 0 22.5px;overflow:hidden;background:#000;color:#000;
  --active:#cc99cc;--inactive:#dda15e;--closed:0%;}
.cover-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
.cover-icon svg{width:24px;height:24px;color:#000;}
.cover-sep{width:4px;flex-shrink:0;background:#000;}
.cover-close{width:45px;flex-shrink:0;border:0;padding:0;font-family:inherit;font-weight:700;
  font-size:14px;letter-spacing:1px;cursor:pointer;background:var(--inactive);color:#000;}
.cover-close.active{background:var(--active);}
.cover-field{flex:1;position:relative;background:var(--inactive);min-width:0;touch-action:none;cursor:ns-resize;}
.cover-track{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(to bottom,var(--active) 0%,var(--active) var(--closed),var(--inactive) var(--closed),var(--inactive) 100%);}
.cover-thumb{position:absolute;left:0;right:0;top:calc(var(--closed) - 2px);height:4px;
  background:#000;z-index:1;pointer-events:none;}
.cover-thumb.hidden{display:none;}
.cover-actions{display:flex;flex-direction:column;gap:4px;width:120px;flex-shrink:0;}
.cover-action{height:45px;border:0;border-radius:0 22.5px 22.5px 0;background:var(--inactive);
  color:#000;font-family:inherit;font-weight:700;font-size:14px;letter-spacing:1px;cursor:pointer;text-transform:uppercase;}
.cover-action.active{background:var(--active);}
.cover,.cover *{color:#000;}

.lock{position:relative;display:flex;align-items:stretch;width:300px;height:45px;
  border-radius:22.5px;overflow:hidden;background:#000;color:#000;--active:#cc99cc;--inactive:#dda15e;}
.lock-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
.lock-icon svg{width:24px;height:24px;color:#000;}
.lock-sep{width:4px;flex-shrink:0;background:#000;}
.lock-toggle,.lock-door{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--inactive);color:#000;}
.lock-toggle.locked,.lock-door.open{background:var(--active);}
.lock-toggle svg,.lock-door svg{width:24px;height:24px;color:#000;}
.lock,.lock *{color:#000;}

.media{display:flex;align-items:stretch;width:660px;height:94px;
  border-radius:22.5px 0 0 22.5px;overflow:hidden;background:#000;color:#000;--active:#cc99cc;--inactive:#dda15e;}
.media-cover{width:94px;height:94px;flex-shrink:0;border:0;padding:0;font-family:inherit;cursor:pointer;border-radius:22.5px 0 0 22.5px;
  display:flex;align-items:center;justify-content:center;color:#000;font-size:18px;font-weight:700;letter-spacing:2px;}
.media-sep{width:4px;flex-shrink:0;background:#000;}
.media-right{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;}
.media-row{display:flex;gap:4px;height:45px;min-width:0;}
.media-text{flex:1;min-width:0;background:var(--inactive);color:#000;padding:3px 12px;
  display:flex;flex-direction:column;justify-content:center;}
.media-artist{font-size:12px;letter-spacing:1px;text-transform:uppercase;}
.media-album{font-size:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.media-play{width:60px;flex-shrink:0;border:0;border-radius:0 22.5px 22.5px 0;
  background:var(--inactive);color:#000;cursor:pointer;display:flex;align-items:center;justify-content:center;}
.media-play.playing{background:var(--active);}
.media-play svg{width:24px;height:24px;color:#000;}
.media-prev,.media-next{width:45px;flex-shrink:0;border:0;background:var(--inactive);
  color:#000;cursor:pointer;display:flex;align-items:center;justify-content:center;}
.media-prev svg,.media-next svg{width:24px;height:24px;color:#000;}
.media-volume{flex:1;position:relative;min-width:0;background:var(--inactive);
  border-radius:0 22.5px 22.5px 0;overflow:hidden;}
.media-volume-track{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(to right,var(--active) 0%,var(--active) var(--volume),var(--inactive) var(--volume),var(--inactive) 100%);}
.media-volume-thumb{position:absolute;top:0;bottom:0;left:calc(var(--volume) - 2px);width:4px;
  background:#000;z-index:1;pointer-events:none;}
.media-volume-value{position:absolute;top:2px;left:12px;z-index:3;color:#000;font-size:14px;
  font-weight:700;letter-spacing:1px;pointer-events:none;}
.media-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
.media,.media *{color:#000;}

.sensor{display:flex;align-items:stretch;gap:0;width:300px;height:30px;}
.sensor-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
  background:#fff;color:#000;border-radius:15px 0 0 15px;padding:0 8px;}
.sensor-icon{width:30px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
.sensor-icon svg{width:20px;height:20px;color:#000;}
.sensor-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sensor-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
  background:#000;color:#fff;font-size:16px;font-weight:700;letter-spacing:1px;white-space:nowrap;padding:0 4px;line-height:1;}
.sensor-value-text{align-self:flex-start;display:block;line-height:1;}
.sensor-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:#fff;}
.sensor-cap{width:30px;flex-shrink:0;background:#fff;border-radius:0 15px 15px 0;}

.temp-sensor{display:flex;align-items:stretch;gap:0;width:300px;height:30px;}
.temp-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
  background:var(--temp);color:#000;border-radius:15px 0 0 15px;padding:0 8px;}
.temp-icon{width:30px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
.temp-icon svg{width:20px;height:20px;color:#000;}
.temp-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.temp-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
  background:#000;color:var(--temp);font-size:16px;font-weight:700;letter-spacing:1px;
  white-space:nowrap;padding:0 4px;line-height:1;}
.temp-value-text{align-self:flex-start;display:block;line-height:1;}
.temp-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:var(--temp);}
.temp-cap{width:30px;flex-shrink:0;background:var(--temp);border-radius:0 15px 15px 0;}
.temp-sensor,.temp-sensor *{font-weight:700;}

.humidity-sensor{width:300px;height:30px;}
.humidity-sensor.with-caps{display:flex;align-items:stretch;}
.humidity-sensor.with-caps .humidity-icon{width:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:var(--humidity);color:#000;cursor:pointer;border-radius:15px 0 0 15px;}
.humidity-sensor.with-caps .humidity-icon svg{width:18px;height:18px;color:#000;}
.humidity-center{flex:1;min-width:0;display:flex;flex-direction:column;background:#000;}
.humidity-top{display:flex;align-items:stretch;gap:0;width:100%;height:24px;}
.humidity-sensor.with-caps .humidity-main{flex:1;min-width:0;display:flex;align-items:center;
  background:#000;color:#fff;padding:0 8px;}
.humidity-name{color:#fff;font-size:12px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.humidity-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
  background:#000;color:var(--humidity);font-size:16px;font-weight:700;letter-spacing:1px;
  white-space:nowrap;padding:0 4px;line-height:1;}
.humidity-value-text{align-self:flex-start;display:block;line-height:1;}
.humidity-cap{width:30px;flex-shrink:0;background:var(--humidity);border-radius:0 15px 15px 0;}
.humidity-sensor.with-caps .humidity-slider{position:relative;width:calc(100% - 8px);height:6px;margin:0 4px;
  background:#333;overflow:hidden;}
.humidity-sensor.no-caps .humidity-top{display:flex;align-items:stretch;gap:0;width:100%;height:24px;}
.humidity-sensor.no-caps .humidity-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
  background:#000;color:#fff;padding:0 8px 0 0;}
.humidity-sensor.no-caps .humidity-icon{width:24px;height:24px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:transparent;color:#fff;cursor:pointer;}
.humidity-sensor.no-caps .humidity-icon svg{width:18px;height:18px;color:#fff;}
.humidity-sensor.no-caps .humidity-slider{position:relative;width:100%;height:6px;margin-top:0;
  background:#333;overflow:hidden;}
.humidity-slider-fill{position:absolute;left:0;top:0;bottom:0;width:var(--value);background:var(--humidity);}
.humidity-slider-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
  background:#000;z-index:1;}

.slider-sensor{width:300px;height:30px;}
.slider-sensor.with-caps{display:flex;align-items:stretch;}
.slider-sensor.with-caps .slider-sensor-icon{width:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:var(--active);color:#000;cursor:pointer;border-radius:15px 0 0 15px;}
.slider-sensor.with-caps .slider-sensor-icon svg{width:18px;height:18px;color:#000;}
.slider-sensor-center{flex:1;min-width:0;display:flex;flex-direction:column;background:#000;}
.slider-sensor-top{display:flex;align-items:stretch;gap:0;width:100%;height:24px;}
.slider-sensor.with-caps .slider-sensor-main{flex:1;min-width:0;display:flex;align-items:center;
  background:#000;color:#fff;padding:0 8px;}
.slider-sensor-name{color:#fff;font-size:12px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.slider-sensor-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
  background:#000;color:var(--active);font-size:16px;font-weight:700;letter-spacing:1px;
  white-space:nowrap;padding:0 4px;line-height:1;}
.slider-sensor-value-text{align-self:flex-start;display:block;line-height:1;}
.slider-sensor-cap{width:30px;flex-shrink:0;background:var(--active);border-radius:0 15px 15px 0;}
.slider-sensor.with-caps .slider-sensor-slider{position:relative;width:calc(100% - 8px);height:6px;margin:0 4px;
  background:var(--inactive);overflow:hidden;}
.slider-sensor.no-caps .slider-sensor-top{display:flex;align-items:stretch;gap:0;width:100%;height:24px;}
.slider-sensor.no-caps .slider-sensor-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
  background:#000;color:#fff;padding:0 8px 0 0;}
.slider-sensor.no-caps .slider-sensor-icon{width:24px;height:24px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:transparent;color:#fff;cursor:pointer;}
.slider-sensor.no-caps .slider-sensor-icon svg{width:18px;height:18px;color:#fff;}
.slider-sensor.no-caps .slider-sensor-slider{position:relative;width:100%;height:6px;margin-top:0;
  background:var(--inactive);overflow:hidden;}
.slider-sensor-fill{position:absolute;left:0;top:0;bottom:0;width:var(--value);background:var(--active);}
.slider-sensor-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
  background:#000;z-index:1;}

.binary-sensor{display:flex;align-items:stretch;width:300px;height:30px;}
.binary-main{flex:1;min-width:0;display:flex;align-items:stretch;gap:0;
  background:var(--state);border-radius:15px 0 0 15px;}
.binary-label{display:flex;align-items:center;gap:8px;flex-shrink:0;
  background:var(--active);color:#000;padding:0 8px;border-radius:15px 0 0 15px;}
.binary-separator{width:4px;flex-shrink:0;background:#000;}
.binary-free{flex:1;min-width:0;background:var(--state);}
.binary-icon{width:30px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
.binary-icon svg{width:20px;height:20px;color:#000;}
.binary-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.binary-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
  background:#000;color:var(--state);font-size:16px;font-weight:700;letter-spacing:1px;
  white-space:nowrap;padding:0 4px;line-height:1;}
.binary-value-text{align-self:flex-start;display:block;line-height:1;}
.binary-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:var(--state);}
.binary-cap{width:30px;flex-shrink:0;background:var(--state);border-radius:0 15px 15px 0;}
.binary-sensor,.binary-sensor *{font-weight:700;}
`;

const amHaIconCss = `
  .unavailable{opacity:.5}
  .slider-icon ha-icon,.climate-icon ha-icon,.climate-power ha-icon,.cover-icon ha-icon,
  .lock-icon ha-icon,.lock-toggle ha-icon,.lock-door ha-icon,.media-play ha-icon,
  .media-prev ha-icon,.media-next ha-icon{width:24px;height:24px;color:#000;--mdc-icon-size:24px}
  .sensor-icon ha-icon,.temp-icon ha-icon,.humidity-icon ha-icon,.slider-sensor-icon ha-icon,
  .binary-icon ha-icon{width:20px;height:20px;color:#000;--mdc-icon-size:20px}
  .humidity-sensor.no-caps .humidity-icon ha-icon,.slider-sensor.no-caps .slider-sensor-icon ha-icon{color:#fff}
  .media-cover ha-icon{width:32px;height:32px;color:#000;--mdc-icon-size:32px}
  .media-cover img{width:100%;height:100%;object-fit:cover;border-radius:inherit}
  am-lcars-room .slider,am-lcars-room .climate,am-lcars-room .cover,am-lcars-room .lock,
  am-lcars-room .media,am-lcars-room .sensor,am-lcars-room .temp-sensor,am-lcars-room .humidity-sensor,
  am-lcars-room .slider-sensor,am-lcars-room .binary-sensor{width:100%;max-width:100%}
  am-lcars-room .grid>*{height:auto!important}
`;

function amEnsureGlobalStyles() {
  if (typeof document === 'undefined' || document.getElementById('am-lcars-global-styles')) return;
  const style = document.createElement('style');
  style.id = 'am-lcars-global-styles';
  style.textContent = `${amFontFace}\n${amComponentCss}\n${amHaIconCss}`;
  document.head.appendChild(style);
}

amEnsureGlobalStyles();

function amRoomStyles(c) {
  return `
    :host{background:black;overflow:hidden}
    .room{height:100%;width:100%;max-height:calc(100vh - var(--header-height));margin:0;background:black;
      display:grid;overflow:hidden;
      grid-template-columns:30px 50px 6px 1fr 1fr 6px 24px 20px 4px 10px;
      grid-template-rows:calc(env(safe-area-inset-top) * 0.6) 0.7fr 0.3fr 22px 8px 4px 8px 22px 1.3fr 30px 30px;
      gap:0;grid-auto-flow:row;
      grid-template-areas:
        "infoborder . . . . . . . . side"
        "infoborder grid grid grid grid grid grid grid . side"
        "infoborder grid grid grid grid grid grid grid . side"
        "footer footer footer footer . . . . . side"
        "footer footer footer footer title title title title . side"
        ". . . . title title title title . side"
        "header header header header title title title title . side"
        "header header header header . . . . . side"
        "actionborder actionborder . content content content content content . side"
        "rooms rooms . . . . corner corner corner corner"
        "rooms rooms . buttons buttons . corner corner corner corner";
    }
    .rooms{grid-area:rooms;background-color:${c.color3}}
    .side{grid-area:side;background-color:${c.color2}}
    .corner{grid-area:corner;z-index:1}
    .content{grid-area:content;z-index:90}
    .infoborder{grid-area:infoborder;background-color:${c.color4}}
    .footer{grid-area:footer}
    .header{grid-area:header}
    .title{grid-area:title}
    .graph{grid-area:graph}
    .grid{grid-area:grid;display:flex;flex-wrap:wrap;gap:5px;align-content:flex-end;padding:4px;overflow-x:hidden;overflow-y:auto;margin-bottom:-18px;border-radius:0 0 0 25px}
    .grid>*{flex-basis:120px;flex-grow:1}
    .buttons{grid-area:buttons;display:flex;gap:6px}
    .buttons>*{flex-basis:50px;flex-grow:1;flex-shrink:1}
    .actionborder{grid-area:actionborder;border-top:10px solid ${c.color2};display:flex;flex-direction:column;gap:4px;padding:4px 0}
    .content{grid-area:content;background-color:black;margin-top:-15px;margin-bottom:-20px;z-index:1;border-top-left-radius:20px;border-bottom-right-radius:20px;overflow:auto;display:flex;flex-direction:column;gap:6px}
    .content>.locks,.content>.power,.content>.covers{display:flex;flex-wrap:wrap;gap:6px}
    .content>.locks>*,.content>.power>*,.content>.covers>*{flex-basis:135px;flex-grow:1;flex-shrink:1}
    .content>.climate,.content>.trv,.content>.mediaplayer{display:flex;flex-direction:column;overflow:visible;gap:4px}
    .footer{grid-area:footer;background-color:${c.color4};border-bottom-left-radius:50px;position:relative}
    .header{grid-area:header;background-color:${c.color2};border-top-left-radius:50px;position:relative}
    .title{grid-area:title;background-color:black;display:grid;grid-template-columns:1fr auto 20px;grid-template-rows:1fr;align-items:center;padding-left:4px}
    .title>.fill{height:100%;background-color:${c.color2}}
    .title>span{font-family:'Antonio',monospace,Arial,sans-serif;text-transform:uppercase;font-size:22px;line-height:20px;padding:0 4px 1px}
    .title>.end{height:100%;background-color:${c.color1};border-top-right-radius:100%;border-bottom-right-radius:100%}
    .footer:after,.header:after{content:"";position:absolute;height:calc(100% - 8px);background:black}
    .footer:after{width:calc(100% - 30px);left:30px;bottom:8px;right:0;border-bottom-left-radius:50px}
    .header:after{width:calc(100% - 80px);left:80px;top:8px;border-top-left-radius:50px}
    .am-nav{width:100%;height:45px;border:0;border-radius:22.5px;background:${c.color3};color:#000;font-family:'Antonio',monospace,Arial,sans-serif;font-weight:700;letter-spacing:1px;cursor:pointer}
  `;
}

function amRoomHtml(roomName) {
  return `
    <ha-card class="room">
      <div class="rooms"></div>
      <div class="side"></div>
      <div class="corner"></div>
      <div class="actionborder"></div>
      <div class="content">
        <div class="locks"></div>
        <div class="power"></div>
        <div class="climate"></div>
        <div class="trv"></div>
        <div class="covers"></div>
        <div class="mediaplayer"></div>
      </div>
      <div class="infoborder"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="title"><div class="fill"></div><span>${amEscape(roomName)}</span><div class="end"></div></div>
      <div class="graph"></div>
      <div class="grid"></div>
      <div class="buttons"></div>
    </ha-card>
  `;
}

function amNavigate(element, path) {
  element.dispatchEvent(new CustomEvent('hass-action', {
    bubbles: true,
    composed: true,
    detail: {
      config: { tap_action: { action: 'navigate', navigation_path: path } },
      action: 'tap'
    }
  }));
}

class AmLcarsEntityCard extends HTMLElement {
  setConfig(config) {
    this._config = config;
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    const { state, domain, active, unavailable, name, icon, attrs } = amInfo(this);
    const readOnly = ['sensor', 'binary_sensor'].includes(domain);
    const unit = attrs.unit_of_measurement || '';
    let value = state?.state || 'unknown';
    if (['switch', 'light', 'fan', 'binary_sensor'].includes(domain)) value = active ? 'EIN' : 'AUS';
    if (domain === 'lock') value = state?.state === 'locked' ? 'VERSCHLOSSEN' : 'AUFGESCHLOSSEN';
    if (unit && !['switch', 'light', 'fan', 'binary_sensor', 'lock'].includes(domain)) value = `${value} ${unit}`;
    this.innerHTML = `
      <style>
        :host{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
        .am-entity{display:flex;align-items:stretch;height:45px;background:var(--inactive,#dda15e);color:#000;border-radius:22.5px;overflow:hidden;cursor:pointer}
        .am-entity.active{background:var(--active,#cc99cc)}
        .am-entity.readonly{cursor:default}
        .am-entity.unavailable{opacity:.5}
        .am-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--active,#cc99cc)}
        .am-icon ha-icon{--mdc-icon-size:24px;color:#000}
        .am-sep{width:4px;flex-shrink:0;background:#000}
        .am-name{flex:1;min-width:0;display:flex;align-items:center;padding:0 8px;font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .am-value{display:flex;align-items:center;padding:0 8px;font-size:14px;font-weight:700;letter-spacing:1px;white-space:nowrap}
      </style>
      <div class="am-entity ${active ? 'active' : ''} ${readOnly ? 'readonly' : ''} ${unavailable ? 'unavailable' : ''}">
        <div class="am-icon"><ha-icon icon="${amEscape(icon)}"></ha-icon></div>
        <div class="am-sep"></div>
        <div class="am-name">${amEscape(name)}</div>
        <div class="am-value">${amEscape(value)}</div>
      </div>
    `;
    const root = this.querySelector('.am-entity');
    if (!readOnly) root.addEventListener('click', () => this._action(domain));
  }

  _action(domain) {
    const action = ['switch', 'light', 'fan'].includes(domain) ? 'toggle' : 'more-info';
    amDispatch(this, { action });
  }
}

customElements.define('am-lcars-entity-card', AmLcarsEntityCard);

function amSliderHtml(info) {
  const { unavailable, name, icon, domain, attrs } = info;
  const isLight = domain === 'light';
  const value = isLight
    ? Math.round(Number(attrs.brightness || 0) / 255 * 100)
    : Math.round(Number(attrs.percentage || 0));
  return `<div class="slider ${unavailable ? 'unavailable' : ''}" style="--value:${value}%" title="${amEscape(name)}">
    <button class="slider-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
    <span class="slider-sep"></span>
    <div class="slider-field">
      <div class="slider-track"></div>
      <div class="slider-thumb"></div>
      <input type="range" class="slider-range" min="0" max="100" step="1" value="${value}" aria-label="${amEscape(name)}">
      <input type="number" class="slider-value" min="0" max="100" step="1" value="${value}" aria-label="${amEscape(name)}">
    </div>
  </div>`;
}

class AmLcarsSliderCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    this.innerHTML = amSliderHtml(info);
    const root = this.querySelector('.slider');
    const range = root.querySelector('.slider-range');
    const number = root.querySelector('.slider-value');
    const isLight = info.domain === 'light';
    const update = (value, call) => {
      const next = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
      root.style.setProperty('--value', `${next}%`);
      range.value = next;
      number.value = next;
      if (call) {
        amCallService(this, isLight ? 'light.turn_on' : 'fan.set_percentage',
          isLight ? { brightness_pct: next } : { percentage: next });
      }
    };
    amBindMoreInfo(this, '.slider-icon');
    range.addEventListener('input', () => update(range.value, false));
    range.addEventListener('change', () => update(range.value, true));
    number.addEventListener('change', () => update(number.value, true));
  }
}

customElements.define('am-lcars-slider-card', AmLcarsSliderCard);

function amClimateHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const on = attrs.hvac_mode ? attrs.hvac_mode !== 'off' : !['off', 'unavailable'].includes(state?.state);
  const actual = Number(attrs.current_temperature ?? 0);
  const target = Number(attrs.temperature ?? attrs.target_temp ?? actual);
  const min = Number(attrs.min_temp ?? 5);
  const max = Number(attrs.max_temp ?? 35);
  const step = Number(attrs.target_temp_step ?? 0.5);
  const pct = Math.max(0, Math.min(100, (target - min) / (max - min) * 100));
  return `<div class="climate ${on ? 'on' : ''} ${unavailable ? 'unavailable' : ''}" style="--value:${pct}%" title="${amEscape(name)}">
    <button class="climate-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
    <span class="climate-sep"></span>
    <button class="climate-power" type="button"><ha-icon icon="mdi:power"></ha-icon></button>
    <span class="climate-sep"></span>
    <div class="climate-field">
      <div class="climate-track"></div>
      <div class="climate-thumb"></div>
      <input type="range" class="climate-range" min="${min}" max="${max}" step="${step}" value="${target}" aria-label="${amEscape(name)}">
      <span class="climate-ist">IST ${actual.toFixed(1)}</span>
      <div class="climate-soll-group"><span>SOLL</span>
        <input type="number" class="climate-soll" min="${min}" max="${max}" step="${step}" value="${target}" aria-label="${amEscape(name)}">
      </div>
    </div>
  </div>`;
}

class AmLcarsClimateCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    this.innerHTML = amClimateHtml(info);
    const root = this.querySelector('.climate');
    const field = root.querySelector('.climate-field');
    const range = root.querySelector('.climate-range');
    const number = root.querySelector('.climate-soll');
    const min = Number(range.min);
    const max = Number(range.max);
    const update = (value, call) => {
      const next = Math.max(min, Math.min(max, Number(value)));
      const pct = (next - min) / (max - min) * 100;
      field.style.setProperty('--value', `${pct}%`);
      range.value = next;
      number.value = next;
      if (call) amCallService(this, 'climate.set_temperature', { temperature: next });
    };
    amBindMoreInfo(this, '.climate-icon');
    root.querySelector('.climate-power').addEventListener('click', () => {
      const on = info.attrs.hvac_mode ? info.attrs.hvac_mode !== 'off' : !['off', 'unavailable'].includes(info.state?.state);
      amCallService(this, on ? 'climate.turn_off' : 'climate.turn_on');
    });
    range.addEventListener('input', () => update(range.value, false));
    range.addEventListener('change', () => update(range.value, true));
    number.addEventListener('change', () => update(number.value, true));
  }
}

customElements.define('am-lcars-climate-card', AmLcarsClimateCard);

function amCoverHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const position = Number(attrs.current_position ?? (state?.state === 'closed' ? 0 : 100));
  const closed = 100 - position;
  return `<div class="cover ${unavailable ? 'unavailable' : ''}" style="--closed:${closed}%" title="${amEscape(name)}">
    <button class="cover-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
    <span class="cover-sep"></span>
    <button class="cover-close ${closed === 100 ? 'active' : ''}" type="button">ZU</button>
    <span class="cover-sep"></span>
    <div class="cover-field">
      <div class="cover-track"></div>
      <div class="cover-thumb ${closed === 0 || closed === 100 ? 'hidden' : ''}"></div>
    </div>
    <span class="cover-sep"></span>
    <div class="cover-actions">
      <button class="cover-action cover-open ${closed === 0 ? 'active' : ''}" type="button">AUF</button>
      <button class="cover-action cover-summer ${closed === 87 ? 'active' : ''}" type="button">SOMMER</button>
    </div>
  </div>`;
}

function amCoverSetVisual(root, closed) {
  root.style.setProperty('--closed', `${closed}%`);
  root.querySelector('.cover-thumb').classList.toggle('hidden', closed === 0 || closed === 100);
  root.querySelector('.cover-close').classList.toggle('active', closed === 100);
  root.querySelector('.cover-open').classList.toggle('active', closed === 0);
  root.querySelector('.cover-summer').classList.toggle('active', closed === 87);
}

class AmLcarsCoverCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    this.innerHTML = amCoverHtml(info);
    const root = this.querySelector('.cover');
    const field = root.querySelector('.cover-field');
    amBindMoreInfo(this, '.cover-icon');
    root.querySelector('.cover-close').addEventListener('click', () => {
      amCoverSetVisual(root, 100);
      amCallService(this, 'cover.close_cover');
    });
    root.querySelector('.cover-open').addEventListener('click', () => {
      amCoverSetVisual(root, 0);
      amCallService(this, 'cover.open_cover');
    });
    root.querySelector('.cover-summer').addEventListener('click', () => {
      amCoverSetVisual(root, 87);
      amCallService(this, 'cover.set_cover_position', { position: 13 });
    });
    const setFromEvent = (event, call) => {
      const rect = field.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const closed = Math.round(ratio * 100);
      amCoverSetVisual(root, closed);
      if (call) amCallService(this, 'cover.set_cover_position', { position: 100 - closed });
    };
    field.addEventListener('pointerdown', event => {
      field.setPointerCapture(event.pointerId);
      setFromEvent(event, false);
    });
    field.addEventListener('pointermove', event => {
      if (field.hasPointerCapture(event.pointerId)) setFromEvent(event, false);
    });
    field.addEventListener('pointerup', event => setFromEvent(event, true));
  }
}

customElements.define('am-lcars-cover-card', AmLcarsCoverCard);

function amLockHtml(info) {
  const { unavailable, name, icon, state } = info;
  const locked = state?.state === 'locked';
  const doorOpen = state?.state === 'open';
  return `<div class="lock ${unavailable ? 'unavailable' : ''}" title="${amEscape(name)}">
    <button class="lock-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
    <span class="lock-sep"></span>
    <button class="lock-toggle ${locked ? 'locked' : ''}" type="button">
      <ha-icon icon="${locked ? 'mdi:lock' : 'mdi:lock-open'}"></ha-icon>
    </button>
    <span class="lock-sep"></span>
    <button class="lock-door ${doorOpen ? 'open' : ''}" type="button"><ha-icon icon="mdi:door"></ha-icon></button>
  </div>`;
}

class AmLcarsLockCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    this.innerHTML = amLockHtml(info);
    amBindMoreInfo(this, '.lock-icon');
    this.querySelector('.lock-toggle').addEventListener('click', () => {
      amCallService(this, info.state?.state === 'locked' ? 'lock.unlock' : 'lock.lock');
    });
    this.querySelector('.lock-door').addEventListener('click', () => amCallService(this, 'lock.open'));
  }
}

customElements.define('am-lcars-lock-card', AmLcarsLockCard);

function amMediaHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const playing = state?.state === 'playing';
  const volume = Math.round(Number(attrs.volume_level ?? 0) * 100);
  const title = attrs.media_title || attrs.friendly_name || name;
  const artist = attrs.media_artist || attrs.media_series_title || attrs.media_channel || '';
  const album = attrs.media_album_name || '';
  const picture = attrs.entity_picture;
  const cover = picture
    ? `<img src="${amEscape(picture)}" alt="">`
    : `<ha-icon icon="${amEscape(icon)}"></ha-icon>`;
  return `<div class="media ${unavailable ? 'unavailable' : ''}" style="--volume:${volume}%" title="${amEscape(name)}">
    <button class="media-cover" type="button">${cover}</button>
    <span class="media-sep"></span>
    <div class="media-right">
      <div class="media-row">
        <div class="media-text">
          <div class="media-album">${amEscape(title)}</div>
          <div class="media-artist">${amEscape([artist, album].filter(Boolean).join(' — '))}</div>
        </div>
        <button class="media-play ${playing ? 'playing' : ''}" type="button">
          <ha-icon icon="${playing ? 'mdi:pause' : 'mdi:play'}"></ha-icon>
        </button>
      </div>
      <div class="media-row">
        <button class="media-prev" type="button"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
        <button class="media-next" type="button"><ha-icon icon="mdi:skip-next"></ha-icon></button>
        <div class="media-volume">
          <div class="media-volume-track"></div>
          <div class="media-volume-thumb"></div>
          <span class="media-volume-value">${volume} %</span>
          <input type="range" class="media-range" min="0" max="100" step="1" value="${volume}" aria-label="${amEscape(name)}">
        </div>
      </div>
    </div>
  </div>`;
}

class AmLcarsMediaCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    this.innerHTML = amMediaHtml(info);
    const root = this.querySelector('.media');
    const range = root.querySelector('.media-range');
    const value = root.querySelector('.media-volume-value');
    amBindMoreInfo(this, '.media-cover');
    root.querySelector('.media-play').addEventListener('click', () => amCallService(this, 'media_player.media_play_pause'));
    root.querySelector('.media-prev').addEventListener('click', () => amCallService(this, 'media_player.media_previous_track'));
    root.querySelector('.media-next').addEventListener('click', () => amCallService(this, 'media_player.media_next_track'));
    range.addEventListener('input', () => {
      const next = Number(range.value);
      root.style.setProperty('--volume', `${next}%`);
      value.textContent = `${next} %`;
    });
    range.addEventListener('change', () => {
      amCallService(this, 'media_player.volume_set', { volume_level: Number(range.value) / 100 });
    });
  }
}

customElements.define('am-lcars-media-card', AmLcarsMediaCard);

function amSensorHtml(info) {
  const { unavailable, name, icon, state, attrs } = info;
  const unit = attrs.unit_of_measurement || '';
  const value = `${state?.state || 'unknown'} ${unit}`.trim();
  return `<div class="sensor ${unavailable ? 'unavailable' : ''}">
    <div class="sensor-main">
      <button class="sensor-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
      <span class="sensor-name">${amEscape(name)}</span>
    </div>
    <div class="sensor-value"><span class="sensor-value-text">${amEscape(value)}</span><div class="sensor-value-line"></div></div>
    <div class="sensor-cap"></div>
  </div>`;
}

class AmLcarsSensorCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = amSensorHtml(amInfo(this));
    amBindMoreInfo(this, '.sensor-icon');
  }
}

customElements.define('am-lcars-sensor-card', AmLcarsSensorCard);

function amTemperatureHtml(info) {
  const { unavailable, name, icon, state, attrs } = info;
  const temp = Number(state?.state);
  const color = amColorForTemp(temp);
  const unit = attrs.unit_of_measurement || '°C';
  return `<div class="temp-sensor ${unavailable ? 'unavailable' : ''}" style="--temp:${color}">
    <div class="temp-main">
      <button class="temp-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
      <span class="temp-name">${amEscape(name)}</span>
    </div>
    <div class="temp-value"><span class="temp-value-text">${amEscape(`${state?.state || 'unknown'} ${unit}`)}</span><div class="temp-value-line"></div></div>
    <div class="temp-cap"></div>
  </div>`;
}

class AmLcarsTemperatureCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = amTemperatureHtml(amInfo(this));
    amBindMoreInfo(this, '.temp-icon');
  }
}

customElements.define('am-lcars-temperature-card', AmLcarsTemperatureCard);

function amHumidityHtml(info) {
  const { unavailable, name, icon, state, attrs } = info;
  const value = Number(state?.state);
  const color = amColorForHumidity(value);
  const unit = attrs.unit_of_measurement || '%';
  return `<div class="humidity-sensor with-caps ${unavailable ? 'unavailable' : ''}" style="--humidity:${color};--value:${value}%">
    <button class="humidity-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
    <div class="humidity-center">
      <div class="humidity-top">
        <div class="humidity-main"><span class="humidity-name">${amEscape(name)}</span></div>
        <div class="humidity-value"><span class="humidity-value-text">${amEscape(`${state?.state || 'unknown'} ${unit}`)}</span></div>
      </div>
      <div class="humidity-slider" aria-hidden="true"><div class="humidity-slider-fill"></div><div class="humidity-slider-thumb"></div></div>
    </div>
    <div class="humidity-cap"></div>
  </div>`;
}

class AmLcarsHumidityCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = amHumidityHtml(amInfo(this));
    amBindMoreInfo(this, '.humidity-icon');
  }
}

customElements.define('am-lcars-humidity-card', AmLcarsHumidityCard);

function amBinaryHtml(info) {
  const { unavailable, name, icon, state } = info;
  const on = state?.state === 'on';
  const color = on ? '#CC99CC' : '#DDA15E';
  const label = on ? 'EIN' : 'AUS';
  return `<div class="binary-sensor ${unavailable ? 'unavailable' : ''}" style="--state:${color}">
    <div class="binary-main">
      <div class="binary-label">
        <button class="binary-icon" type="button"><ha-icon icon="${amEscape(icon)}"></ha-icon></button>
        <span class="binary-name">${amEscape(name)}</span>
      </div>
      <div class="binary-separator"></div>
      <div class="binary-free"></div>
    </div>
    <div class="binary-value"><span class="binary-value-text">${label}</span><div class="binary-value-line"></div></div>
    <div class="binary-cap"></div>
  </div>`;
}

class AmLcarsBinaryCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = amBinaryHtml(amInfo(this));
    amBindMoreInfo(this, '.binary-icon');
  }
}

customElements.define('am-lcars-binary-card', AmLcarsBinaryCard);

function amCardTagFor(entity, state) {
  const domain = entity.entity_id.split('.')[0];
  const attrs = state?.attributes || {};
  const deviceClass = attrs.device_class;
  if (domain === 'light' && attrs.brightness !== undefined && attrs.brightness !== null) return 'am-lcars-slider-card';
  if (domain === 'fan' && attrs.percentage !== undefined && attrs.percentage !== null) return 'am-lcars-slider-card';
  if (domain === 'climate') return 'am-lcars-climate-card';
  if (domain === 'cover') return 'am-lcars-cover-card';
  if (domain === 'lock') return 'am-lcars-lock-card';
  if (domain === 'media_player') return 'am-lcars-media-card';
  if (domain === 'sensor') {
    if (deviceClass === 'temperature') return 'am-lcars-temperature-card';
    if (deviceClass === 'humidity') return 'am-lcars-humidity-card';
    return 'am-lcars-sensor-card';
  }
  if (domain === 'binary_sensor') return 'am-lcars-binary-card';
  return 'am-lcars-entity-card';
}

class AmLcarsRoom extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.config = config;
    this._dc = config.dashboardConfig || { absolute_fullscreen: false };
    this.colors = amDefaultColors;
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = `<style>${amRoomStyles(this.colors)}</style>${amRoomHtml(this.config.room)}`;
    this._fillSegments();
  }

  _fillSegments() {
    const areaId = this._config.area_id;
    const devices = Object.values(this._hass.devices || {})
      .filter(device => device.area_id === areaId)
      .map(device => device.id);
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = allEntities.filter(entity =>
      entity.area_id === areaId || (entity.device_id && devices.includes(entity.device_id))
    );
    const everyroom = allEntities.filter(entity => (entity.labels || []).includes('everyroom'));
    const hasLabel = (entity, label) => (entity.labels || []).includes(label);
    const unique = entities => [...new Map(entities.map(entity => [entity.entity_id, entity])).values()];
    const locks = unique(roomEntities.filter(entity => hasLabel(entity, 'lcars_room_control') && entity.entity_id.startsWith('lock.')));
    const power = unique(roomEntities.filter(entity =>
      hasLabel(entity, 'powertoggle') || hasLabel(entity, 'licht') ||
      (hasLabel(entity, 'lcars_room_control') && !entity.entity_id.startsWith('lock.')) ||
      hasLabel(entity, 'button')
    ));
    const climate = unique(roomEntities.filter(entity => hasLabel(entity, 'thermostat')));
    const trv = unique(roomEntities.filter(entity => hasLabel(entity, 'heizung')));
    const covers = unique(roomEntities.filter(entity => hasLabel(entity, 'cover')));
    const media = unique(roomEntities.filter(entity => (entity.labels || []).map(label => label.toLowerCase()).includes('mediaplayer')));
    const infos = unique([...everyroom, ...roomEntities].filter(entity => hasLabel(entity, 'info')));
    this._addCards('.locks', locks);
    this._addCards('.power', power);
    this._addCards('.climate', climate);
    this._addCards('.trv', trv);
    this._addCards('.covers', covers);
    this._addCards('.mediaplayer', media);
    this._addCards('.grid', infos);
    this._addNav('.rooms', 'Räume', `${this._config.basepath}/floor-${this._config.floor_id}`);
  }

  _addCards(selector, entities) {
    const container = this.querySelector(selector);
    if (!container) return;
    for (const entity of entities) {
      const state = this._hass.states[entity.entity_id];
      const card = document.createElement(amCardTagFor(entity, state));
      card.setConfig({ entity });
      card.hass = this._hass;
      container.appendChild(card);
    }
  }

  _addNav(selector, label, path) {
    const container = this.querySelector(selector);
    if (!container) return;
    const button = document.createElement('button');
    button.className = 'am-nav';
    button.textContent = label;
    button.addEventListener('click', () => amNavigate(button, path));
    container.appendChild(button);
  }

  getCardSize() {
    return 3;
  }
}

customElements.define('am-lcars-room', AmLcarsRoom);

class AmLcarsDashboardStrategy extends HTMLElement {
  static async generate(config = {}, hass) {
    const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    const areas = Object.values(hass.areas || {});
    const segment = document.location.pathname.split('/').filter(Boolean)[0];
    const base = segment ? `/${segment}` : '/lovelace';
    const floorPath = floor => `floor-${floor.floor_id}`;
    const roomPath = area => `room-${area.area_id}`;
    const views = [
      {
        title: 'Etagen',
        path: 'home',
        icon: 'mdi:home',
        cards: floors.length
          ? floors.map(floor => ({
              type: 'shortcut',
              label: floor.name,
              icon: floor.icon || 'mdi:floor-plan',
              tap_action: {
                action: 'navigate',
                navigation_path: `${base}/${floorPath(floor)}`
              }
            }))
          : [{ type: 'markdown', content: 'Keine Etagen vorhanden.' }]
      }
    ];

    for (const floor of floors) {
      const rooms = areas
        .filter(area => area.floor_id === floor.floor_id)
        .sort((a, b) => a.name.localeCompare(b.name, 'de'));
      views.push({
        title: floor.name,
        path: floorPath(floor),
        icon: floor.icon || 'mdi:floor-plan',
        cards: rooms.length
          ? rooms.map(room => ({
              type: 'shortcut',
              label: room.name,
              icon: room.icon || 'mdi:door',
              tap_action: {
                action: 'navigate',
                navigation_path: `${base}/${roomPath(room)}`
              }
            }))
          : [{ type: 'markdown', content: 'Keine Räume auf dieser Etage.' }]
      });
    }

    for (const room of areas) {
      views.push({
        title: room.name,
        path: roomPath(room),
        icon: room.icon || 'mdi:door',
        type: 'panel',
        cards: [
          {
            type: 'custom:am-lcars-room',
            room: room.name,
            area_id: room.area_id,
            floor_id: room.floor_id,
            basepath: base
          }
        ]
      });
    }

    return {
      title: config.title || 'LCARS',
      views
    };
  }
}

customElements.define('ll-strategy-dashboard-am-lcars-strategy', AmLcarsDashboardStrategy);

window.customStrategies = window.customStrategies || [];
if (!window.customStrategies.some(entry => entry.type === 'am-lcars-strategy')) {
  window.customStrategies.push({
    type: 'am-lcars-strategy',
    strategyType: 'dashboard',
    name: 'AM LCARS Strategy',
    description: 'LCARS Dashboard für Home Assistant mit Hausübersicht und Raumansichten.',
    documentationURL: 'https://github.com/atopetiff/am_lcars'
  });
}

export { amCardTagFor, amColorForTemp, amColorForHumidity };
