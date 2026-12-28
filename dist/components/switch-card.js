import { amAddComponentStyles } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  am-lcars-switch-card{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
`);

class AmLcarsSwitchCard extends AmLcarsEntityCard {}

customElements.define('am-lcars-switch-card', AmLcarsSwitchCard);

export { AmLcarsSwitchCard };
