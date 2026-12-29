import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amCallService, amRender, amFormatValue, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .media{display:flex;align-items:stretch;width:660px;height:var(--am-double-height-input,94px);
    border-radius:var(--am-input-radius,22.5px) 0 0 var(--am-input-radius,22.5px);overflow:hidden;background:#000;color:#000;--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);}
  .media-cover{width:var(--am-double-height-input,94px);height:var(--am-double-height-input,94px);flex-shrink:0;border:0;padding:0;font-family:inherit;cursor:pointer;border-radius:var(--am-input-radius,22.5px) 0 0 var(--am-input-radius,22.5px);
    display:flex;align-items:center;justify-content:center;color:#000;font-size:18px;font-weight:700;letter-spacing:2px;}
  .media-sep{width:4px;flex-shrink:0;background:#000;}
  .media-right{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;}
  .media-row{display:flex;gap:4px;height:var(--am-base-height-input,45px);min-width:0;}
  .media-text{flex:1;min-width:0;background:var(--inactive);color:#000;padding:3px 12px;
    display:flex;flex-direction:column;justify-content:center;}
  .media-artist{font-size:12px;letter-spacing:1px;text-transform:uppercase;}
  .media-album{font-size:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .media-play{width:60px;flex-shrink:0;border:0;border-radius:0 var(--am-input-radius,22.5px) var(--am-input-radius,22.5px) 0;
    background:var(--inactive);color:#000;cursor:pointer;display:flex;align-items:center;justify-content:center;}
  .media-play.playing{background:var(--active);}
  .media-prev,.media-next{width:var(--am-base-height-input,45px);flex-shrink:0;border:0;background:var(--inactive);
    color:#000;cursor:pointer;display:flex;align-items:center;justify-content:center;}
  .media-volume{flex:1;position:relative;min-width:0;background:var(--inactive);
    border-radius:0 var(--am-input-radius,22.5px) var(--am-input-radius,22.5px) 0;overflow:hidden;}
  .media-volume-track{position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(to right,var(--active) 0%,var(--active) var(--volume),var(--inactive) var(--volume),var(--inactive) 100%);}
  .media-volume-thumb{position:absolute;top:0;bottom:0;left:calc(var(--volume) - 2px);width:4px;
    background:#000;z-index:1;pointer-events:none;}
  .media-volume-value{position:absolute;top:2px;left:12px;z-index:3;color:#000;font-size:14px;
    font-weight:700;letter-spacing:1px;pointer-events:none;}
  .media-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
  .media,.media *{color:#000;}
`);

function amMediaHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const playing = state?.state === 'playing';
  const volume = Number(attrs.volume_level ?? 0) * 100;
  const title = attrs.media_title || attrs.friendly_name || name;
  const artist = attrs.media_artist || attrs.media_series_title || attrs.media_channel || '';
  const album = attrs.media_album_name || '';
  const picture = attrs.entity_picture;
  const cover = picture
    ? `<img src="${amEscape(picture)}" alt="">`
    : amIconHtml(icon, info.entity.entity_id);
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
          <span class="media-volume-value">${amFormatValue(volume, '%', info.displayPrecision)}</span>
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
    amRender(this, amMediaHtml(info), () => {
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
      value.textContent = amFormatValue(next, '%', info.displayPrecision);
    });
    range.addEventListener('change', () => {
      amCallService(this, 'media_player.volume_set', { volume_level: Number(range.value) / 100 });
    });
    });
  }
}

customElements.define('am-lcars-media-card', AmLcarsMediaCard);

export { AmLcarsMediaCard };
