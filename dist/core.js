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

const amComponentCssParts = [];

function amAddComponentStyles(css) {
  amComponentCssParts.push(css);
}

const amSharedCss = `
  am-lcars-entity-card,am-lcars-switch-card,am-lcars-slider-card,am-lcars-climate-card,
  am-lcars-cover-card,am-lcars-lock-card,am-lcars-media-card,am-lcars-sensor-card,
  am-lcars-temperature-card,am-lcars-humidity-card,am-lcars-binary-card{
    display:block;font-family:'Antonio',monospace,Arial,sans-serif;
  }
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
  style.textContent = `${amFontFace}\n${amComponentCssParts.join('\n')}\n${amSharedCss}`;
  document.head.appendChild(style);
}

export {
  amDefaultColors,
  amEscape,
  amInfo,
  amDispatch,
  amMoreInfo,
  amCallService,
  amBindMoreInfo,
  amColorForTemp,
  amColorForHumidity,
  amAddComponentStyles,
  amEnsureGlobalStyles
};
