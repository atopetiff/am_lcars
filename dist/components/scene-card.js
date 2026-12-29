import {
  amAddComponentStyles,
  amInfo,
  amEscape,
  amRender,
  amIconHtml,
  amMoreInfo,
  amCallService
} from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  am-lcars-scene-card{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
  am-lcars-scene-card .am-entity{cursor:default}
  am-lcars-scene-card .am-icon{cursor:pointer}
  am-lcars-scene-card .am-name{align-items:flex-end;justify-content:flex-end;text-align:right;padding:0 8px 4px;cursor:pointer}
`);

class AmLcarsSceneCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const { active, unavailable, name, icon } = amInfo(this);
    amRender(this, `
      <div class="am-entity am-scene ${active ? 'active' : ''} ${unavailable ? 'unavailable' : ''}">
        <div class="am-icon">${amIconHtml(icon, this._config.entity.entity_id)}</div>
        <div class="am-sep"></div>
        <div class="am-name">${amEscape(name)}</div>
      </div>
    `, () => {
      this.querySelector('.am-icon').addEventListener('click', () => amMoreInfo(this));
      this.querySelector('.am-name').addEventListener('click', () => amCallService(this, 'scene.turn_on'));
    });
  }
}

customElements.define('am-lcars-scene-card', AmLcarsSceneCard);

export { AmLcarsSceneCard };
