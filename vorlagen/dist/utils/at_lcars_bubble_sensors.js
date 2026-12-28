import { lcars_bubble_base_all_css, lcars_bubble_base_css, lcars_bubble_base_css_extra_mode } from "./at_lcars_bubble_base_overwrites.js";

export function lcars_bubble_pv(entity,
  config = {},
  color = {
    inactive: "coral",
    active: "red",
    stated: "white"
  },
  height = "55px",
  fontSize = {
    name: "18px",
    state: "18px"
  },
  border = {

    leftRound: true,
    rightRound: true,
    radius: 25,
    radiusOverwrite: ""
  },
  icon = {
    show: true,
    right: false,
    width: 40,
    bg_overwrite: null
  },
  show_name = false
) {
  let extraModeCss = lcars_bubble_base_css_extra_mode(config,color);

  let icon_bg = icon.bg_overwrite ? "${state == 'on' ? '" + color.active + "' : '" + icon.bg_overwrite + "'}" : color.active;
  console.log(entity,border);
  const baseCss = lcars_bubble_base_css("sensor",color,height,fontSize,border,icon);
  const borderRadius = border.radiusOverwrite?border.radiusOverwrite:`${border.leftRound?border.radius:0}px ${border.rightRound?border.radius+"px "+border.radius:"0px 0"}px ${border.leftRound?border.radius:0}px`;
  var card =
  {
    type: "custom:bubble-card",
    card_type: "button",
    button_type: "state",

    force_icon: false,
    show_name: show_name,
    icon: "",
    show_attribute: false,
    button_action: {},
    sub_button: [],
    use_accent_color: true,
    show_state: true,
    show_icon: icon.show,

    scrolling_effect: false,
    styles: `
      ${baseCss}
      * {
        ${borderRadius == "" ? "" : `--bubble-border-radius: ${borderRadius};`};
      }

      .bubble-icon-container, .large.bubble-icon-container {
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
        ${border.leftRound == false ? "border-top-left-radius: 0px; border-top-left-radius: 0px; " : ""}
        padding-left: ${icon.right ? "0px" : "4px"};
        padding-right: ${icon.right ? "4px" : "0px"};
        ${icon.right ? "order: 2;" : ""}
      }

      
      .bubble-name-container {
       
        height: 80%;
        align-items: ${icon.right ? "flex-start" : "flex-end"};
        justify-content: ${icon.right ? "flex-start" : "flex-end"};
        max-width: calc(100% - ${icon.show == true ? icon.width : 0}px);
      }

      .bubble-name {
        align-items: flex-end;   
        text-align: right;
      }

      .bubble-state {
        text-align: ${icon.right ? "left" : "right"};

      }
        ${extraModeCss}
    `

  };

  if (entity) {
    card = {
      ...card,
      entity: entity,
    }
  }

  return card;
}

export function lcars_bubble_sensor_pv_slider(entity,
  config = {},
color = {
    inactive: "coral",
    active: "red",
    stated: "white"
  },
  height = "55px",
  fontSize = {
    name: "18px",
    state: "18px"
  },
  border = {

    leftRound: true,
    rightRound: true,
    radius: 25,
    radiusOverwrite: ""
  },
  icon = {
    show: true,
    right: false,
    width: 40,
    bg_overwrite: null
  },
  show_name = false,
  slider_max = 100,
  slider_orientation = "left"
) {
  console.log("sensor slider",entity);
  let extraModeCss = "";
  if (!!config.colorblind) {
    let cbborder = color.stated?color.stated:"${state == 'off' ? '" + color.active + "' : '" + color.active + "'}"
    extraModeCss = `
        ${extraModeCss}
        .bubble-background{
            box-shadow: inset 0px 0px 0px 5px ${color.inactive} !important;
            opacity: 1 !important;
        }
        
        *{
        --bubble-button-main-background-color: transparent;
        
            --primary-text-color: white;
        }
            .bubble-range-fill{
            z-index: 200;
            }
        .bubble-name-container{
          z-index: 300;
        }
        .bubble-sub-button-container{
          z-index: 400;
        }

    `;
  }
  const borderColor = "${state > 0 ? 'black' : '" + color.inactive + "'}"
  let sliderBorder = `1px 0px 0px 0px ${borderColor}`;
  switch (slider_orientation) {
    case "right":
      sliderBorder = `-1px 0px 0px 0px ${borderColor}`;
      break;
    case "top":
      sliderBorder = `0px 1px 0px 0px ${borderColor}`;
      break;
    case "bottom":
      sliderBorder = `0px -1px 0px 0px ${borderColor}`;
      break;

  }

  const baseCss =`
  ${lcars_bubble_base_all_css("sensor", {
      bubble_default_color: color.active,
      bubble_button_main_background_color: color.inactive,
      bubble_button_icon_background_color: "transparent",
      bubble_sub_button_background_color: "#ffffffaa",
    }, height, fontSize, border, icon)}
    
    .bubble-range-fill{
      --bubble-slider-fill-color: ${color.active} !important;
    }

    .bubble-content-container{
      position: relative;
    }
    .bubble-main-icon-container.bubble-icon-container{
      height: auto !important;
      position: absolute;
      margin-inline-start: 0px;
      margin: 0px;
    }

    .bubble-name-container.name-container{
      margin: 0px;
    }
    .bubble-state,.bubble-name {
      padding: 2px 4px 2px 4px;

      font-weight: bold;
      /* background-color: #cc6699; */
      opacity: 1;
      word-break: break-word;
      /*text-shadow:  -2px 0px 0px #cc6699,
                    -2px -2px 0px #cc6699,
                    0px -2px 0px #cc6699,
                    2px -2px 0px #cc6699,
                    2px 0px 0px #cc6699,
                    2px 2px 0px #cc6699,
                    0px 2px 0px #cc6699,
                    -2px 2px 0px #cc6699;*/
      align-content: center;
      }
      
  
  `;
  const borderRadius = border.radiusOverwrite?border.radiusOverwrite:`${border.leftRound?border.radius:0}px ${border.rightRound?border.radius+"px "+border.radius:"0px 0"}px ${border.leftRound?border.radius:0}px`;
  
  const styles = `
  ${baseCss}
  * {
    ${borderRadius == "" ? "" : `--bubble-border-radius: ${borderRadius};`};
  }
  .bubble-range-fill{
    /*border-right: 4px solid black;*/
    box-shadow: ${sliderBorder};
  }
  
  .bubble-name-container.name-container .bubble-name.name{
    order: 2;
    align-content: flex-end;
  }
    .bubble-button-container{
          box-shadow: inset 0px -1px 0px ${color.inactive};
    }
    .bubble-state,.bubble-name {
      
      text-align: right;
      ${border.rightRound?"padding-right: 15px;":""}
      
  }
  ${extraModeCss}

  `;
  // //console.log("styles",styles);
  return {
    type: "custom:bubble-card",
    card_type: "button",
    button_type: "slider",
    styles: styles,
    show_state: false,
    show_attribute: true,

    entity: entity,
    button_action: {

      tap_action: {
        action: "more-info"
      }
    },
    show_icon: true,
    show_name: show_name,
    tap_to_slide: false,
    relative_slide: false,
    slider_live_update: true,
    scrolling_effect: false,
    state_content: [
      "state"
    ],

    min_value: 0,
    max_value: slider_max,
    slider_fill_orientation: slider_orientation

  };
}

export function lcars_bubble_pv_slider(entity, config = {}, color_active = "#00e1ff", color_inactive = "#006673", height = "55px", fontSize = "18px", borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, slider_max = 100, slider_orientation = "left") {
  let extraModeCss = "";
  if (!!config.colorblind) {
    let border = "${state == 'off' ? '" + color_inactive + "' : '" + color_active + "'}"
    extraModeCss = `
        ${extraModeCss}
        .bubble-background{
            box-shadow: inset 0px 0px 0px 5px ${color_inactive} !important;
            opacity: 1 !important;
        }
        
        *{
        --bubble-button-main-background-color: transparent;
        
            --primary-text-color: white;
        }
            .bubble-range-fill{
            z-index: 200;
            }
        .bubble-name-container{
          z-index: 300;
        }
        .bubble-sub-button-container{
          z-index: 400;
        }

    `;
  }
  let border = "1px 0px 0px 0px black";
  switch (slider_orientation) {
    case "right":
      border = "-1px 0px 0px 0px black";
      break;
    case "top":
      border = "0px 1px 0px 0px black";
      break;
    case "bottom":
      border = "0px -1px 0px 0px black";
      break;

  }
  
  const styles = `
    :host{
      height: 100%;
      min-height: 45px;
      }
  * {
    height: 100% !important;
    ${borderRadius == "" ? "" : `--bubble-border-radius: ${borderRadius};`};
    --row-height: 45px;
    --bubble-default-color: ${color_active};
    --bubble-icon-color: black;
    --bubble-button-main-background-color: ${color_inactive};
    --bubble-sub-button-background-color: #ffffffaa;
    --primary-text-color: black;
    --ha-font-family-body: 'Antonio', monospace, Arial, sans-serif;
    --bubble-button-icon-background-color: transparent;
    text-transform: uppercase;
    font-family: 'Antonio',monospace, Arial, sans-serif;
  }
  .bubble-range-fill{
    /*border-right: 4px solid black;*/
    box-shadow: ${border};
    --bubble-slider-fill-color: ${color_active} !important;
  }
  .bubble-content-container{
  position: relative;
  }
  .bubble-main-icon-container.bubble-icon-container{
    height: auto !important;
    position: absolute;
    margin-inline-start: 0px;
    margin: 0px;
  }

  .bubble-name-container.name-container{
    margin: 0px;
    }
  .bubble-name-container.name-container .bubble-name.name{
    order: 2;
    font-size: 14px;
    align-content: flex-end;
  }
    .bubble-button-container{
          box-shadow: inset 0px -1px 0px ${color_inactive};
    }
    .bubble-state,.bubble-name {
    font-size: 18px;
    font-weight: bold;
    /* background-color: #cc6699; */
    opacity: 1;
    text-align: right;
    padding: 4px;
    word-break: break-word;
    /*text-shadow:  -2px 0px 0px #cc6699,
                  -2px -2px 0px #cc6699,
                  0px -2px 0px #cc6699,
                  2px -2px 0px #cc6699,
                  2px 0px 0px #cc6699,
                  2px 2px 0px #cc6699,
                  0px 2px 0px #cc6699,
                  -2px 2px 0px #cc6699;*/
}
  ${extraModeCss}

  `;
  // //console.log("styles",styles);
  return {
    type: "custom:bubble-card",
    card_type: "button",
    button_type: "slider",
    styles: styles,
    show_state: false,
    show_attribute: true,

    entity: entity,
    button_action: {

      tap_action: {
        action: "more-info"
      }
    },
    show_icon: true,
    show_name: true,
    tap_to_slide: false,
    relative_slide: false,
    slider_live_update: true,
    scrolling_effect: false,
    state_content: [
      "state"
    ],

    min_value: 0,
    max_value: slider_max,
    slider_fill_orientation: slider_orientation

  };
}



export function lcars_bubble_sensor_numeric_ok_when_greater_zero(entity, config = {},
  color = {
    inactive: "coral",
    active: "red"
  },
  height = "55px",
  fontSize = {
    name:"18px",
    state: "18px"
  },
  border = {

    leftRound: true,
    rightRound: true,
    radius: 25,
    radiusOverwrite: ""
  },
  icon = {
    show: true,
    right: false,
    width: 40,
    bg_overwrite: null
  },
  show_name = false) {
  let newcolor = {
    ...color,
    stated:"${state > 0 ? '" + color.active + "' : '" + color.inactive + "'}"
  };
  
  let card = lcars_bubble_pv(entity, config, newcolor, height, fontSize, border, icon, show_name);
  return card;
}

export function lcars_button_sensor(entity, config = {},
  color = {
    inactive: "coral",
    active: "red"
  },
  height = "55px",
  fontSize = {
    name:"18px",
    state: "18px"
  },
  border = {

    leftRound: true,
    rightRound: true,
    radius: 25,
    radiusOverwrite: ""
  },
  icon = {
    show: true,
    right: false,
    width: 40,
    bg_overwrite: null
  },
  show_name = false,
  slider_max = 100,
  slider_orientation = "left"
) {
  let newcolor = {
    ...color,
    // stated:"${state > 0 ? '" + color.active + "' : '" + color.inactive + "'}"
  };

  if(entity.labels.map(l => l.toLowerCase()).find(l => l=="battery")){

    console.log("battery entity",entity);
    return lcars_bubble_sensor_slider(entity.entity_id, config, newcolor, height, fontSize, border, icon, show_name,100,slider_orientation);
  }
  let sliderLabel = entity.labels.map(l => l.toLowerCase()).find(l => l.startsWith("lcars_slider_max_"))
  if(sliderLabel){
    console.log("slider entity",entity);
    const slider_max = sliderLabel.replace("lcars_slider_max_", "");
            
    return  lcars_bubble_sensor_slider(entity.entity_id, config, newcolor, height, fontSize, border, icon, show_name,slider_max,slider_orientation);

  }
  let card = lcars_bubble_pv(entity.entity_id, config, newcolor, height, fontSize, border, icon, show_name);
  return card;
}
export function lcars_bubble_pv_battery_state(entity, config = {}, 
  color = {
    inactive: "coral",
    active: "red"
  },
  height = "55px",
  fontSize = {
    name:"18px",
    state: "18px"
  },
  border = {

    leftRound: true,
    rightRound: true,
    radius: 25,
    radiusOverwrite: ""
  },
  icon = {
    show: true,
    right: false,
    width: 40,
    bg_overwrite: null
  },
  show_name = false) {
  let newcolor = {
    ...color,
    stated:"${state > 0 ? (state>10?(state>15?(state>18?(state>21?(state>25?'#c00000ff':'#ff9d00ff'):'#009e00ff'):'#fff311ff'):'#ffff80ff'):'#5555ff') : '#aaaaff'}"
  };

  let card = lcars_bubble_pv(entity, config, newcolor, height, fontSize, border, icon, show_name);
  return card;
}
// export function lcars_bubble_pv_battery_unload(entity, config = {}, color = "coral", color_active = "red", height = "55px", fontSize = "18px", leftRound = true, rightRound = true, borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, show_name = false, icon_right = false) {
//   let stated_color = "${state > 0 ? '" + color_active + "' : '" + color + "'}";
//   let card = lcars_bubble_pv(entity, config, color, color_active, height, fontSize, leftRound, rightRound, borderRadius, showIcon, iconWidth, icon_bg_overwrite, show_name, stated_color, icon_right);
//   return card;
// }
// export function lcars_bubble_pv_power(entity, config = {}, color = "coral", color_active = "red", height = "55px", fontSize = "18px", leftRound = true, rightRound = true, borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, show_name = false, icon_right = false) {
//   let stated_color = "${state > 0 ? '" + color_active + "' : '" + color + "'}";
//   let card = lcars_bubble_pv(entity, config, color, color_active, height, fontSize, leftRound, rightRound, borderRadius, showIcon, iconWidth, icon_bg_overwrite, show_name, stated_color, icon_right);
//   return card;
// }
// export function lcars_bubble_pv_house(entity, config = {}, color = "coral", color_active = "red", height = "55px", fontSize = "18px", leftRound = true, rightRound = true, borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, show_name = false, icon_right = false) {
//   let stated_color = "${state > 0 ? '" + color_active + "' : '" + color + "'}";
//   let card = lcars_bubble_pv(entity, config, color, color_active, height, fontSize, leftRound, rightRound, borderRadius, showIcon, iconWidth, icon_bg_overwrite, show_name, stated_color, icon_right);
//   return card;
// }
// export function lcars_bubble_pv_battery_load(entity, config = {}, color = "coral", color_active = "red", height = "55px", fontSize = "18px", leftRound = true, rightRound = true, borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, show_name = false, icon_right = false) {
//   let stated_color = "${state > 0 ? '" + color_active + "' : '" + color + "'}";
//   let card = lcars_bubble_pv(entity, config, color, color_active, height, fontSize, leftRound, rightRound, borderRadius, showIcon, iconWidth, icon_bg_overwrite, show_name, stated_color, icon_right);
//   return card;
// }
// export function lcars_bubble_pv_net_out(entity, config = {}, color = "coral", color_active = "red", height = "55px", fontSize = "18px", leftRound = true, rightRound = true, borderRadius = "", showIcon = true, iconWidth = 40, icon_bg_overwrite = null, show_name = false, icon_right = false) {
//   let stated_color = "${state > 0 ? '" + color_active + "' : '" + color + "'}";
//   let card = lcars_bubble_pv(entity, config, color, color_active, height, fontSize, leftRound, rightRound, borderRadius, showIcon, iconWidth, icon_bg_overwrite, show_name, stated_color, icon_right);
//   return card;
// }


export function lcars_mini_graph_pv(pv, consumption, net) {
  const entities = [];

  pv.forEach(p => {
    entities.push({
      entity: p.entity_id,
      color: "yellow",
      smoothing: false,
      show_state: false,
      show_legend_state: false,
      show_indicator: true,
      show_graph: true,
      show_line: true,
      show_fill: false,
      show_points: true,
      show_legend: false,
      show_name: true,
      name: "PV"
    });
  });
  consumption.forEach(c => {
    entities.push({
      entity: c.entity_id,
      color: "orange",
      smoothing: false,
      show_state: true,
      show_legend_state: true,
      show_indicator: true,
      show_graph: true,
      show_line: true,
      show_fill: false,
      show_points: true,
      show_legend: true,
      show_name: true,
      name: "Verbrauch"
    });
  });
  net.forEach(n => {
    entities.push({
      entity: n.entity_id,
      color: "blue",
      smoothing: false,
      show_state: false,
      show_legend_state: true,
      show_indicator: true,
      show_graph: true,
      show_line: true,
      show_fill: false,
      show_points: true,
      show_legend: true,
      show_name: true,
      name: "Netz"
    });
  });

  return {
    type: "custom:mini-graph-card",
    show: {
      state: true,
      icon: false,
      graph: "line",
      labels: true,
      name: false,
      name_adaptive_color: true,
      smoothing: false
    },
    name: false,
    points_per_hour: 6,
    hours_to_show: 12,
    height: 110,
    font_size: 70,
    line_width: 3,
    entities: [
      ...entities
    ]
  };
}