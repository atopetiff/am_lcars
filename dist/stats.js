import { amHasAnyLabel, amHasLabel, amRoomEntities, amUniqueEntities } from './config.js';

function amDeviceClass(hass, entity) {
  return hass.states?.[entity.entity_id]?.attributes?.device_class || entity.device_class || '';
}

function amWithDeviceClass(hass, entities, classes) {
  return entities.filter(entity => classes.includes(amDeviceClass(hass, entity)));
}

function amPlotlyEntity(entity, options = {}) {
  return { entity: typeof entity === 'string' ? entity : entity.entity_id, ...options };
}

function amPlotlyGraph(title, entities, hoursToShow = 12) {
  return {
    type: 'custom:plotly-graph',
    entities,
    refresh_interval: 10,
    title,
    hours_to_show: hoursToShow,
    layout: {
      yaxis: { visible: true, fixedrange: true },
      xaxis: {
        rangeselector: {
          y: 1.2,
          buttons: [
            { count: 1, step: 'minute' },
            { count: 1, step: 'hour' },
            { count: 12, step: 'hour' },
            { count: 1, step: 'day' },
            { count: 7, step: 'day' }
          ]
        }
      }
    }
  };
}

function amClimateLinkEntities(hass, areaId) {
  const allEntities = Object.values(hass.entities || {});
  const roomEntities = amRoomEntities(hass, areaId);
  return amUniqueEntities([
    ...roomEntities.filter(entity =>
      entity.entity_id.startsWith('climate.')
      || amHasAnyLabel(entity, ['window', 'fenster', 'climate', 'valve_open', 'heizung', 'thermostat'])
      || ['temperature', 'humidity'].includes(amDeviceClass(hass, entity))
    ),
    ...allEntities.filter(entity => amHasAnyLabel(entity, ['outside_sun', 'outside_shadow']))
  ]);
}

function amStatsClimateConfig(hass, areaId) {
  const allEntities = Object.values(hass.entities || {});
  const roomEntities = amRoomEntities(hass, areaId);
  const climate = roomEntities.filter(entity => entity.entity_id.startsWith('climate.') || amHasLabel(entity, 'thermostat'));
  const temperature = amWithDeviceClass(hass, roomEntities, ['temperature']);
  const humidity = amWithDeviceClass(hass, roomEntities, ['humidity']);
  const trvs = roomEntities.filter(entity => amHasLabel(entity, 'heizung'));
  const valveOpen = roomEntities.filter(entity => amHasLabel(entity, 'valve_open'));
  const outsideSun = allEntities.find(entity => amHasLabel(entity, 'outside_sun'));
  const outsideShadow = allEntities.find(entity => amHasLabel(entity, 'outside_shadow'));
  const entities = [
    ...trvs.map(entity => amPlotlyEntity(entity, {
      attribute: 'temperature', yaxis: 'y9', line: { color: '#ff4444', width: 2 }, show_value: true
    })),
    ...climate.map(entity => amPlotlyEntity(entity, {
      attribute: 'temperature', yaxis: 'y9', line: { color: '#22bb22', width: 2 }, show_value: true
    })),
    ...temperature.map(entity => amPlotlyEntity(entity, {
      yaxis: 'y9', line: { color: 'orange', width: 3 }, show_value: true
    })),
    ...humidity.map(entity => amPlotlyEntity(entity, {
      yaxis: 'y1', statistic: 'mean', period: 'auto', line: { color: '#09f', width: 3 }, show_value: true
    })),
    ...valveOpen.map(entity => amPlotlyEntity(entity, {
      yaxis: 'y7', fill: 'tozeroy', line: { color: '#bb00ff', width: 1 }, show_value: true
    }))
  ];
  if (outsideSun) entities.push(amPlotlyEntity(outsideSun, { yaxis: 'y9', fill: 'tozeroy', line: { color: '#44aaff' } }));
  if (outsideShadow) entities.push(amPlotlyEntity(outsideShadow, { yaxis: 'y9', fill: 'tozeroy', line: { color: '#0000ff' }, show_value: true }));
  const config = amPlotlyGraph('Climate', entities, 12);
  config.layout.yaxis9 = { visible: true, fixedrange: true };
  config.layout.yaxis7 = { visible: true, fixedrange: true, gridcolor: '#aa00ff', minallowed: 0, maxallowed: 100 };
  return config;
}

function amStatsBatteryConfig(hass, areaId) {
  const batteries = amRoomEntities(hass, areaId).filter(entity => amHasLabel(entity, 'battery'));
  return amPlotlyGraph('Batteries', batteries.map(entity => amPlotlyEntity(entity, {
    yaxis: 'y1', line: { width: 2 }, show_value: true
  })), 120);
}

function amStatsAirConfig(hass, areaId, kind) {
  const definitions = {
    aqi: { title: 'Luftqualität', classes: ['aqi', 'air_quality'] },
    voc: { title: 'VOC', classes: ['volatile_organic_compounds', 'volatile_organic_compounds_parts'] },
    co2: { title: 'CO2', classes: ['carbon_dioxide'] }
  };
  const definition = definitions[kind];
  if (!definition) return null;
  const entities = amWithDeviceClass(hass, amRoomEntities(hass, areaId), definition.classes);
  if (!entities.length) return null;
  return amPlotlyGraph(definition.title, entities.map(entity => amPlotlyEntity(entity, {
    yaxis: 'y1', statistic: 'mean', period: 'auto', line: { width: 2 }, show_value: true
  })), 12);
}

function amStatsLinks(hass, areaId) {
  const roomEntities = amRoomEntities(hass, areaId);
  const groups = [
    { label: 'Climate', entities: amClimateLinkEntities(hass, areaId) },
    { label: 'Batteries', entities: roomEntities.filter(entity => amHasLabel(entity, 'battery')) },
    { label: 'Strom', entities: roomEntities.filter(entity => amHasAnyLabel(entity, ['powerconsumption', 'power'])) },
    { label: 'stats', entities: roomEntities.filter(entity => amHasAnyLabel(entity, ['stats', 'showstats'])) }
  ];
  const history = groups.map(group => ({
    label: group.label,
    path: `/history?entity_id=${encodeURIComponent(group.entities.map(entity => entity.entity_id).join(','))}`,
    icon: 'mdi:poll'
  }));
  const logbook = groups.map(group => ({
    label: `LOG ${group.label}`,
    path: `/logbook?entity_id=${encodeURIComponent(group.entities.map(entity => entity.entity_id).join(','))}`,
    icon: 'mdi:format-list-bulleted'
  }));
  return [
    ...history,
    { label: 'all', path: `/history?area_id=${encodeURIComponent(areaId)}`, icon: 'mdi:poll' },
    ...logbook,
    { label: 'LOG all', path: `/logbook?area_id=${encodeURIComponent(areaId)}`, icon: 'mdi:format-list-bulleted' }
  ];
}

export {
  amClimateLinkEntities,
  amStatsAirConfig,
  amStatsBatteryConfig,
  amStatsClimateConfig,
  amStatsLinks,
  amWithDeviceClass
};
