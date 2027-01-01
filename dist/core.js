const amDefaultColors = { color1: '#cc6699', color2: '#cc99cc', color3: '#9999ff', color4: '#9999cc' };
const amDefaultBaseHeightInput = 45;
const amDefaultBaseHeightSensor = 30;
const amDefaultAlarmColor = '#cc0000';
const amDefaultYellowAlertColor = '#d2bf50';
const amAlarmRoomColor = 'fuchsia';
const amFontUrl = new URL('./Antonio.woff2', import.meta.url).href;
const amFontFace = `@font-face{font-family:'Antonio';src:url('${amFontUrl}') format('woff2');font-style:normal;font-display:swap}`;

function amEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function amNormalizeColor(value) {
  const color = String(value ?? '').trim();
  if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(color)) return color;
  if (/^[a-z]+$/i.test(color)) return color;
  if (/^(?:rgb|hsl)a?\([0-9.,%\s+-]+\)$/i.test(color)) return color;
  return null;
}

function amParseRoomColors(value) {
  const values = String(value ?? '').split(',');
  if (values.length !== 4) return null;
  const colors = values.map(amNormalizeColor);
  if (colors.some(color => !color)) return null;
  return { color1: colors[0], color2: colors[1], color3: colors[2], color4: colors[3] };
}

function amConfiguredRoomColors(config = {}) {
  const source = config?.dashboardConfig ? { ...config, ...config.dashboardConfig } : (config || {});
  const colors = {};
  for (let index = 1; index <= 4; index += 1) {
    const key = `color${index}`;
    colors[key] = amNormalizeColor(source[key] ?? source[`room_color_${index}`]) || amDefaultColors[key];
  }
  return colors;
}

function amResolveRoomColors(hass, areaId, config = {}) {
  const source = config?.dashboardConfig ? { ...config, ...config.dashboardConfig } : (config || {});
  const configured = amConfiguredRoomColors(source);
  if (source.color_overwrite === true || source.colors_overwrite === true || source.room_color_overwrite === true) {
    return configured;
  }
  const colorEntity = Object.values(hass?.entities || {}).find(entity =>
    entity.area_id === areaId &&
    (entity.labels || []).some(label => String(label).toLowerCase() === 'lcars_color')
  );
  if (!colorEntity) return configured;
  return amParseRoomColors(hass?.states?.[colorEntity.entity_id]?.state) || configured;
}

function amIconHtml(icon, entityId) {
  if (entityId) return `<ha-state-icon data-am-entity-id="${amEscape(entityId)}"></ha-state-icon>`;
  return icon ? `<ha-icon icon="${amEscape(icon)}"></ha-icon>` : '';
}

function amFormatNumber(value, precision = 2) {
  if (value === undefined || value === null || value === '') return String(value ?? '');
  const number = Number(value);
  const parsedPrecision = precision === undefined || precision === null ? NaN : Number(precision);
  const digits = Number.isInteger(parsedPrecision) && parsedPrecision >= 0 ? parsedPrecision : 2;
  return Number.isFinite(number) ? number.toFixed(digits) : String(value);
}

function amFormatValue(value, unit = '', precision = 2) {
  const formatted = amFormatNumber(value, precision);
  return unit ? `${formatted} ${unit}`.trim() : formatted;
}

function amInfo(card) {
  const entity = card._config.entity;
  const state = card._hass.states[entity.entity_id];
  const domain = entity.entity_id.split('.')[0];
  const attrs = state?.attributes || {};
  const active = ['on', 'playing', 'heat', 'locked', 'open'].includes(state?.state);
  const unavailable = !state || state.state === 'unavailable';
  const name = entity.name || attrs.friendly_name || entity.entity_id;
  const registryEntity = card._hass.entities?.[entity.entity_id] || entity;
  const icon = registryEntity.icon || attrs.icon || '';
  const displayPrecision = registryEntity.display_precision
    ?? entity.display_precision
    ?? attrs.display_precision
    ?? registryEntity.options?.display_precision
    ?? entity.options?.display_precision
    ?? registryEntity.sensor?.display_precision
    ?? entity.sensor?.display_precision;
  return { entity, state, domain, attrs, active, unavailable, name, icon, displayPrecision, registryEntity };
}

function amBindEntityIcons(card) {
  if (!card?._hass || !card.querySelectorAll) return;
  const configuredEntity = card._config?.entity;
  for (const element of card.querySelectorAll('ha-state-icon[data-am-entity-id]')) {
    const entityId = element.getAttribute('data-am-entity-id');
    const state = card._hass.states?.[entityId];
    const registryEntity = card._hass.entities?.[entityId]
      || (configuredEntity?.entity_id === entityId ? configuredEntity : undefined);
    const icon = registryEntity?.icon || state?.attributes?.icon || '';
    element.hass = card._hass;
    element.stateObj = state;
    element.state = state;
    element.icon = icon || undefined;
  }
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

function amStateChanged(oldState, newState) {
  if (!oldState || !newState) return oldState !== newState;
  if (oldState.state !== newState.state) return true;
  if (oldState.last_changed !== newState.last_changed || oldState.last_updated !== newState.last_updated) return true;
  return JSON.stringify(oldState.attributes || {}) !== JSON.stringify(newState.attributes || {});
}

function amPatchNode(oldNode, newNode) {
  if (!oldNode) return false;
  if (oldNode.nodeType !== newNode.nodeType || oldNode.tagName !== newNode.tagName) {
    oldNode.replaceWith(newNode.cloneNode(true));
    return true;
  }
  if (oldNode.nodeType === 3) {
    if (oldNode.nodeValue !== newNode.nodeValue) oldNode.nodeValue = newNode.nodeValue;
    return false;
  }

  for (const attribute of Array.from(oldNode.attributes)) {
    if (!newNode.hasAttribute(attribute.name)) oldNode.removeAttribute(attribute.name);
  }
  for (const attribute of Array.from(newNode.attributes)) {
    if (oldNode.getAttribute(attribute.name) !== attribute.value) {
      oldNode.setAttribute(attribute.name, attribute.value);
    }
  }

  if (oldNode.tagName === 'INPUT') {
    const value = newNode.getAttribute('value') ?? '';
    if (oldNode.value !== value && oldNode !== document.activeElement) oldNode.value = value;
  }
  if (oldNode.tagName === 'HA-ICON') {
    const icon = newNode.getAttribute('icon');
    if (icon && oldNode.icon !== icon) oldNode.icon = icon;
  }

  const oldChildren = Array.from(oldNode.childNodes);
  const newChildren = Array.from(newNode.childNodes);
  for (let index = 0; index < newChildren.length; index += 1) {
    if (oldChildren[index]) amPatchNode(oldChildren[index], newChildren[index]);
    else oldNode.appendChild(newChildren[index].cloneNode(true));
  }
  for (let index = newChildren.length; index < oldChildren.length; index += 1) {
    oldChildren[index].remove();
  }
  return false;
}

function amPatchDom(root, html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  const newRoot = template.content.firstElementChild;
  const oldRoot = root.firstElementChild;
  if (!newRoot) {
    root.innerHTML = '';
    return;
  }
  if (!oldRoot || amPatchNode(oldRoot, newRoot)) {
    if (!oldRoot) root.appendChild(newRoot.cloneNode(true));
  }
}

function amRender(card, html, bind) {
  if (!card._amDomReady) {
    card.innerHTML = html;
    card._amDomReady = true;
    amBindEntityIcons(card);
    if (bind) bind();
    return;
  }
  amPatchDom(card, html);
  amBindEntityIcons(card);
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
  am-lcars-temperature-card,am-lcars-humidity-card,am-lcars-binary-card,
  am-lcars-voc-card,am-lcars-co2-card,am-lcars-air-quality-card{
    display:block;font-family:'Antonio',monospace,Arial,sans-serif;
  }
  .unavailable{opacity:.5}
  ha-state-icon[data-am-entity-id]{display:inline-flex;align-items:center;justify-content:center;line-height:0}
  .slider-icon :is(ha-icon,ha-state-icon),.climate-icon :is(ha-icon,ha-state-icon),.climate-power :is(ha-icon,ha-state-icon),.cover-icon :is(ha-icon,ha-state-icon),
  .lock-icon :is(ha-icon,ha-state-icon),.lock-toggle :is(ha-icon,ha-state-icon),.lock-door :is(ha-icon,ha-state-icon),.media-play :is(ha-icon,ha-state-icon),
  .media-prev :is(ha-icon,ha-state-icon),.media-next :is(ha-icon,ha-state-icon){width:24px;height:24px;color:#000;--mdc-icon-size:24px}
  .sensor-icon :is(ha-icon,ha-state-icon),.temp-icon :is(ha-icon,ha-state-icon),.humidity-icon :is(ha-icon,ha-state-icon),.slider-sensor-icon :is(ha-icon,ha-state-icon),
  .binary-icon :is(ha-icon,ha-state-icon),.air-icon :is(ha-icon,ha-state-icon){width:20px;height:20px;color:#000;--mdc-icon-size:20px}
  .sensor.no-caps,.temp-sensor.no-caps,.humidity-sensor.no-caps,.slider-sensor.no-caps,.binary-sensor.no-caps,.air-sensor.no-caps{--am-no-caps-icon-size:calc(var(--am-base-height-sensor,30px) / 2);}
  .sensor.no-caps .sensor-icon :is(ha-icon,ha-state-icon),.temp-sensor.no-caps .temp-icon :is(ha-icon,ha-state-icon),.humidity-sensor.no-caps .humidity-icon :is(ha-icon,ha-state-icon),.slider-sensor.no-caps .slider-sensor-icon :is(ha-icon,ha-state-icon),.binary-sensor.no-caps .binary-icon :is(ha-icon,ha-state-icon),.air-sensor.no-caps .air-icon :is(ha-icon,ha-state-icon){color:#fff}
  .media-cover :is(ha-icon,ha-state-icon){width:32px;height:32px;color:#000;--mdc-icon-size:32px}
  .media-cover img{width:100%;height:100%;object-fit:cover;border-radius:inherit}
  :is(am-lcars-room,am-lcars-room-config) .slider,:is(am-lcars-room,am-lcars-room-config) .climate,:is(am-lcars-room,am-lcars-room-config) .cover,:is(am-lcars-room,am-lcars-room-config) .lock,
  :is(am-lcars-room,am-lcars-room-config) .media{width:100%;max-width:100%;min-width:0}
  :is(am-lcars-room,am-lcars-room-config) .sensor,:is(am-lcars-room,am-lcars-room-config) .temp-sensor,:is(am-lcars-room,am-lcars-room-config) .humidity-sensor,
  :is(am-lcars-room,am-lcars-room-config) .slider-sensor,:is(am-lcars-room,am-lcars-room-config) .binary-sensor,:is(am-lcars-room,am-lcars-room-config) .air-sensor{width:100%;max-width:100%;min-width:0;overflow:hidden}
  :is(am-lcars-room,am-lcars-room-config) .sensor-value,:is(am-lcars-room,am-lcars-room-config) .temp-value,:is(am-lcars-room,am-lcars-room-config) .humidity-value,
  :is(am-lcars-room,am-lcars-room-config) .binary-value,:is(am-lcars-room,am-lcars-room-config) .air-value{min-width:0;overflow:hidden}
  :is(am-lcars-room,am-lcars-room-config) .sensor-value-text,:is(am-lcars-room,am-lcars-room-config) .temp-value-text,:is(am-lcars-room,am-lcars-room-config) .humidity-value-text,
  :is(am-lcars-room,am-lcars-room-config) .binary-value-text,:is(am-lcars-room,am-lcars-room-config) .air-value-text{min-width:0;overflow:hidden;text-overflow:ellipsis}
  :is(am-lcars-room,am-lcars-room-config) .grid,:is(am-lcars-room,am-lcars-room-config) .content{max-width:100%;min-width:0}
  :is(am-lcars-room,am-lcars-room-config) .grid>*,:is(am-lcars-room,am-lcars-room-config) .content>*{min-width:0;max-width:100%}
  :is(am-lcars-room,am-lcars-room-config) .grid>am-lcars-voc-card,:is(am-lcars-room,am-lcars-room-config) .grid>am-lcars-co2-card,:is(am-lcars-room,am-lcars-room-config) .grid>am-lcars-air-quality-card{flex-basis:300px}
  :is(am-lcars-room,am-lcars-room-config) .grid *,:is(am-lcars-room,am-lcars-room-config) .content *{max-width:100%;min-width:0}
  :is(am-lcars-room,am-lcars-room-config) .grid>*{height:auto!important}
`;

function amComponentStyles() {
  return `${amFontFace}\n${amComponentCssParts.join('\n')}\n${amSharedCss}`;
}

function amEnsureGlobalStyles() {
  if (typeof document === 'undefined' || document.getElementById('am-lcars-global-styles')) return;
  const style = document.createElement('style');
  style.id = 'am-lcars-global-styles';
  style.textContent = amComponentStyles();
  document.head.appendChild(style);
}

export {
  amDefaultColors,
  amNormalizeColor,
  amParseRoomColors,
  amConfiguredRoomColors,
  amResolveRoomColors,
  amDefaultBaseHeightInput,
  amDefaultBaseHeightSensor,
  amDefaultAlarmColor,
  amDefaultYellowAlertColor,
  amAlarmRoomColor,
  amEscape,
  amIconHtml,
  amBindEntityIcons,
  amInfo,
  amFormatNumber,
  amFormatValue,
  amDispatch,
  amMoreInfo,
  amCallService,
  amBindMoreInfo,
  amRender,
  amStateChanged,
  amColorForTemp,
  amColorForHumidity,
  amAddComponentStyles,
  amComponentStyles,
  amEnsureGlobalStyles
};
