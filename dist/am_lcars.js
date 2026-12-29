import { amEnsureGlobalStyles } from './core.js';

import './components/entity-card.js';
import './components/switch-card.js';
import './components/scene-card.js';
import './components/alarm-card.js';
import './components/slider-card.js';
import './components/climate-card.js';
import './components/cover-card.js';
import './components/lock-card.js';
import './components/media-card.js';
import './components/sensor-card.js';
import './components/temperature-card.js';
import './components/humidity-card.js';
import './components/binary-card.js';

import './room.js';
import './strategy.js';

amEnsureGlobalStyles();

export { amCardTagFor } from './room.js';
export { amColorForTemp, amColorForHumidity } from './core.js';
