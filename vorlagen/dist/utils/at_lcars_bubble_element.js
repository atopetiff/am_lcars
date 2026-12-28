
export function lcars_bubble_element_base(entity, config = {},
  color = {
    icon: {
      active: "goldenrod",
      inactive: "goldenrod",
      stated: ""
    },
    background: {
      active: "goldenrod",
      inactive: "blue",
      stated: ""
    }
  },
  height = 55,
  fontSize = { name: "14px", state: "16px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 42, bg_overwrite: null },
  show_name = false,
  show_state = false,show_fullname=false) {

  const borderRadius = border.radiusOverwrite ? border.radiusOverwrite : `${border.leftRound ? border.radius : 0}px ${border.rightRound ? border.radius + "px " + border.radius : "0px 0"}px ${border.leftRound ? border.radius : 0}px`;

  var styles = `
      :host{
        height: 100%;
        min-height: ${height}px;
        height: ${height}px;
      }

      * {
      opacity: 1 !important;
        height: 100% !important;
        --row-height: ${height}px;
        text-transform: uppercase;
        box-sizing: border-box;
         --bubble-border-radius: ${borderRadius} !important;
         --ha-font-family-body: 'Antonio', monospace, Arial, sans-serif;
         font-family: 'Antonio',monospace, Arial, sans-serif;
         --primary-text-color: black;
      }

      .bubble-background{
      border-radius: ${borderRadius} !important
      }
      
      .bubble-icon-container{
        margin-inline-start: 0px;
        margin: 0px;
        margin-left: 0px;
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
        width: ${icon.width}px;
        box-shadow: 4px 0px 0px black;
      }
      .large .bubble-icon-container{
          margin-inline-start: 0px;
          min-width: ${icon.width}px;
      }
      .bubble-main-icon{
        align-content: center;
      }

      /*Inhalt*/
      .bubble-name-container.name-container{
        margin-left: 8px;
      }
      .bubble-name-container.name-container .bubble-state,
      .bubble-name-container.name-container .bubble-name{
        font-family: 'Antonio',monospace, Arial, sans-serif !important;
      }
      .bubble-name-container.name-container .bubble-state{
        order:1;
        opacity: 1;
        font-weight: bold;
        align-items: center;
        font-size: ${fontSize.state};
        line-height: unset;

      }
      .bubble-name-container.name-container .bubble-name{
        order:2;
        justify-content: flex-end;
        align-items: flex-end;
        font-size: ${fontSize.name};
        line-height: unset;
        padding-bottom: 2px;
      }
        .bubble-sub-button-name-container{
          color: black;
        }
        .scrolling-container span {
    align-content: flex-end;
}
  `;

  if (icon.show) {
    styles = `
      ${styles}
      ${icon.right ? `
        .bubble-range-slider{
          box-shadow: 4px 0px 0px black;
        
        }
        .bubble-icon-container{
          border-top-left-radius: 0px;
          border-bottom-left-radius: 0px;
          box-shadow: -4px 0px 0px black ;
          }
          `: `
          .bubble-range-slider{
            box-shadow: -4px 0px 0px black;
          
          }

        .bubble-icon-container{
          border-top-right-radius: 0px;
          border-bottom-right-radius: 0px;
          box-shadow: 4px 0px 0px black;
        }
      
      `}
    `;
  }
  console.log("colors", color);
  //Colors:
  styles = `
    ${styles}
    *{
      --bubble-default-color: ${color.background.stated ? color.background.stated : color.background.active};
      --bubble-icon-color: black;
      --bubble-button-main-background-color: ${color.background.stated ? color.background.stated : color.background.inactive};
      --icon-primary-color: black;
      --bubble-icon-background-color: ${color.icon.stated ? color.icon.stated : color.icon.active};
      --bubble-slider-fill-color:${color.background.stated ? color.background.stated : color.background.active} !important;
    }
    .bubble-name-container.name-container .bubble-state,
      .bubble-name-container.name-container .bubble-name{
        color: black;
      }
    .bubble-main-icon{
      opacity: 1 !important;
    }
  `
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

  var card =
  {
    type: "custom:bubble-card",
    card_type: "button",
    button_type: "switch",

    force_icon: false,
    show_name: true,
    icon: "",
    show_attribute: false,
    button_action: {},
    sub_button: [],
    use_accent_color: true,
    show_state: true,
    show_icon: true,

    styles: `
      ${styles}
      ${extraModeCss}
    `

  };

  if (entity) {
    card = {
      ...card,
      entity: entity.entity_id,
    }
    if (!!entity.name&&show_fullname==false) {
      card={
        ...card,
        name: entity.name
      }
    }else{
      console.log(entity);
    }
  }

  
  return card;
}



export function lcars_bubble_toggle(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, show_name, show_state,show_fullname);
  card = {
    ...card,
    show_state: false
  }
  return card;
}

export function lcars_bubble_lock(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, show_name, show_state,show_fullname);
  card = {
    ...card,
    sub_button: [
      {
        entity: entity.entity_id,
        tap_action: {
          action: "perform-action",
          perform_action: 'lock.open',
          target: {
            entity_id: entity.entity_id
          }
        },
        name: "Geschlossen",
        show_name: true,
        scrolling_effect: false,
        show_background: true,
        state_background: true,
        show_icon: false,
      }
    ],
    styles: `
    ${card.styles}

    .bubble-sub-button-container {
      width: calc(50% - ${icon.width + 8}px);
      border-left: 4px solid black;
      inset-inline-end: 0px;
    }
    .bubble-sub-button-container .bubble-sub-button{
        width: 100%;
        border-radius: 0px;
        padding: 2px 4px 2px 4px;
        word-break: break-word;
        background-color: ${"${state == 'open' ? '" + color.inactive + "' : '" + color.active + "'}"}

        }
        
        .bubble-sub-button-container .bubble-sub-button *{
          align-items: center;
          align-content: center;
          font-size: ${fontSize.state} !important;
        }
      .bubble-range-fill.range-fill{
        box-shadow: ${"${state == 'off' ? '0px 0px 0px transparent' : '4px 0px 0px black'}"}

      }
    `
  }
  return card;
}

export function lcars_bubble_textinput(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, show_name, show_state,show_fullname);
  return card;
}

function slider_border(slider_orientation = "left", width = 4) {
  var seperatorShadow = `${width}px 0px 0px black`;
  switch (slider_orientation) {
    case "right":
      seperatorShadow = `-${width}px 0px 0px black`;
      break;
    case "top":
      seperatorShadow = `0px -${width}px 0px black`;
      break;
    case "bottom":
      seperatorShadow = `0px ${width}px 0px black`;
      break;

    default:
      break;
  }
  return `
  .bubble-range-fill.range-fill{
    box-shadow: ${seperatorShadow};
  }`;
}

function slider_icon_respect(icon = { show: true, right: false, width: 40, bg_overwrite: null }) {
  if (icon.show) {
    return `
      .bubble-range-slider.range-slider.fill-orientation-${icon.right ? 'right' : 'left'}{
        margin-${icon.right ? 'right' : 'left'}: ${icon.width + 4}px;
        width: calc(100% - ${icon.width + 4}px);
      }
    `;
  } else {
    return "";
  }
}

export function lcars_bubble_numberslider(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false,
  slider_max = 100,
  slider_orientation = "left"
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, show_name, show_state,show_fullname);

  card = {
    ...card,
    button_type: "slider",
    show_state: true,
    slider_fill_orientation: slider_orientation,
    styles: `
      ${card.styles}
      ${slider_icon_respect(icon)}

      ${slider_border(slider_orientation, 4)}
    `
  };
  return card;
}

export function lcars_bubble_binarysensor(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  var card = lcars_bubble_sensor(entity, height, color, height, fontSize, border, icon, show_name, show_state);
  return card;
}

export function lcars_bubble_sensor_slider(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: null, state: null },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false,
  slider_max = 100,
  slider_orientation = "left"
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  let fontSizeCalculated = {
    name: fontSize.name ? fontSize.name : height - 15 + "px",
    state: fontSize.state ? fontSize.state : height - 5 + "px"
  };
  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSizeCalculated, border, icon, show_name, show_state,show_fullname);

  card = {
    ...card,
    button_type: "slider",
    show_state: true,
    show_name: show_name,
    styles: `
      ${card.styles}
      ${slider_border(slider_orientation)}
      
      /*Inhalt*/
      .bubble-name-container.name-container{
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-rows: 1fr;
        grid-template-areas: "name state";
      }
      .bubble-name-container.name-container .bubble-state,
      .bubble-name-container.name-container .bubble-name{
      }
      .bubble-name-container.name-container .bubble-state{
        grid-area: state;
        order: 2;
        opacity: 1;
        font-weight: bold;
        align-items: flex-start;
        font-size: ${fontSizeCalculated.state} !important;
        color: ${color.active};
        background: black;
        padding: 0px 0px 4px 0px;
        padding-bottom: 4px;
        background-clip: content-box;
        border-left: 4px solid black;
        border-right: 4px solid black;
      }
      .bubble-name-container.name-container .bubble-name{
      grid-area: name;
        order: 1;
        justify-content: start;
        align-items: center;
        font-size: ${fontSizeCalculated.name};
        padding-bottom: 2px;
      }
      .bubble-icon-container{
      box-shadow: none;
      background: transparent;
      }
      .bubble-main-icon{
      padding-left: 4px;}
    `
  };
  return card;
}
export function lcars_bubble_sensor(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: null, state: null },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  let fontSizeCalculated = {
    name: fontSize?.name ? fontSize.name : height - 15 + "px",
    state: fontSize?.state ? fontSize.state : height - 5 + "px"
  };
  let stated = "beige";
  const on = color.active;
  const off = color.inactive;
  if (entity.labels.map(l => l.toLowerCase()).includes("temperatur")) {
    stated = "${state > 0 ? (state>10?(state>15?(state>18?(state>21?(state>25?'#c00000ff':'#ff9d00ff'):'#009e00ff'):'#fff311ff'):'#ffff80ff'):'#5555ff') : '#aaaaff'}";
  } else if (entity.labels.map(l => l.toLowerCase()).includes("luftfeuchte")) {
    stated = "${state > 0? (state > 40? (state > 50?(state > 55?(state > 57?(state > 61?(state > 70?'#004cffff':'#00ffb7ff'):'#00cd85ff'):'#00bd00ff'):'#a6d400ff'):'#ff920dff'):'#b00000ff') :'#716d30ff'}"
  } else if (entity.labels.map(l => l.toLowerCase()).includes("okwhenon")) {
    stated = "${state == 'on' ? '" + on + "' : '" + off + "'}";
  } else if (entity.labels.map(l => l.toLowerCase()).includes("fenster")) {
    stated = "${state == 'off' ? '" + on + "' : '#cc0000'}";
  }
  else if (entity.labels.map(l => l.toLowerCase()).includes("okwhenoff")) {
    stated = "${state == 'off' ? '" + on + "' : '" + off + "'}";
  }
  else if (entity.labels.map(l => l.toLowerCase()).includes("okwhengreater0")) {
    stated = "${state < 1 ? '" + off + "' : '" + on + "'}";
  }
  else if (entity.labels.map(l => l.toLowerCase()).includes("okwhen0")) {
    stated = "${state == 0 ? '" + on + "' : '" + off + "'}";
  }
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: stated
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: stated
    }
  }



  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSizeCalculated, border, { show: icon.show, width: icon.width - 5, right: icon.right, bg_overwrite: icon.bg_overwrite }, show_name, show_state,show_fullname);
  card = {
    ...card,
    button_type: "slider",
    show_state: show_state,
    show_name: show_name,
    scrolling_effect: false,
    button_action:{
        tap_action:{ 
          action: "more-info"
        }
    },
    styles: `
      ${card.styles}
      /*Inhalt*/
      .bubble-name-container.name-container{
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-rows: 1fr;
        grid-template-areas: "name state";
      }
      .bubble-name-container.name-container .bubble-state,
      .bubble-name-container.name-container .bubble-name{
      }
      .bubble-name-container.name-container .bubble-state{
        grid-area: state;
        order: 2;
        opacity: 1;
        font-weight: bold;
        align-items: flex-start;
        font-size: ${fontSizeCalculated.state} !important;
        line-height: 0.75;
        color: ${colorDetails.background.stated};
        align-content: flex-start;
        background: transparent;
        padding: 0px 0px 4px 0px;
        padding-bottom: 4px;
        background-clip: content-box;
        border-left: 4px solid black;
        border-right: 4px solid black;
        position: relative;
        z-index:0;
        }
      .bubble-name-container.name-container .bubble-state:before{
        content: "";/*`+ "${state}" + `*/
        z-index:-1;

        width: 100%;
        font-size: inherit;
        height: calc(1em + 2px );
        background: black;
        position: absolute;
      }
      .bubble-name-container.name-container .bubble-name{
        grid-area: name;
        order: 1;
        justify-content: start;
        align-items: center;
            align-content: center;
        font-size: ${fontSizeCalculated.name};
        padding-bottom: 0px;
        /*max-width: 60%;*/

      }
      .bubble-icon-container{
      box-shadow: none;
      }
      .bubble-icon-container{

        width: ${icon.width-2}px;
      }
      .large .bubble-icon-container{
      --mdc-icon-size: ${icon.width}px;
          min-width: ${icon.width}px;
          min-height: ${icon.width}px;
      }
      .bubble-main-icon{
        align-content: center;
        margin-top: -4px;
        padding-left:2px;
      }

    `
  };
  return card;
}
export function lcars_bubble_climate(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {

  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }

  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, true, true,show_fullname);
  card = {
    ...card,
    button_type: "slider",
    show_state: false,
    show_attribute: true,
    sub_button: [
      {

        attribute: "temperature",
        show_icon: false,
        show_background: false,
        show_arrow: false,
        state_background: false,
        show_name: false,
        show_attribute: true,

        scrolling_effect: false,
        tap_action: {
          action: "more-info"
        },
        hold_action: {
          action: "more-info"
        }
      },
      {
        select_attribute: "hvac_modes",
        show_attribute: false,
        attribute: "hvac_modes",
        show_icon: true,

        show_background: true,
        show_arrow: false,
        state_background: false,
        show_name: false,
        hold_action: {
          action: "more-info"
        }
      }
    ],

    tap_action: {
      action: "more-info"
    },

    double_tap_action: {
      action: "toggle"
    },

    attribute: "current_temperature",
    show_icon: true,
    show_name: true,
    tap_to_slide: false,
    relative_slide: false,
    slider_live_update: false,
    state_content: [
      "current_temperature",
    ],
    styles: `
      ${card.styles}
      ${slider_border("left")}
      .bubble-range-slider.range-slider.fill-orientation-${icon.right ? 'right' : 'left'}{
        margin-${icon.right ? 'right' : 'left'}: ${icon.width + 4}px;
        width: calc(100% - ${icon.width + 4 + (2 * 46)}px);
      }

      .bubble-sub-button-container{
        gap: 0px;
        inset-inline-end: 0px;
      }
      .bubble-sub-button-container .bubble-sub-button{
        width: ${icon.width + 4}px;
        border-left: 4px solid black;
        border-radius: 0px;
        padding: 2px 4px 2px 4px;
        word-break: break-word;
        background-color: ${"${state == 'off' ? '" + color.inactive + "' : '" + color.active + "'}"}

        }
        
        .bubble-sub-button-container .bubble-sub-button *{
          align-items: center;
          align-content: center;
          font-size: ${fontSize.state} !important;
        }
      .bubble-range-fill.range-fill{
        box-shadow: ${"${state == 'off' ? '0px 0px 0px transparent' : '4px 0px 0px black'}"}

      }
    `
  };
  return card;
}
export function lcars_bubble_climate_vertical(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  slider_orientation = "bottom"
) {

  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }

  var card = lcars_bubble_element_base(entity, config, colorDetails, height, fontSize, border, icon, true, true,show_fullname);
  card = {
    ...card,
    button_type: "slider",
    show_state: false,
    show_attribute: false,
    sub_button: [
      {
        select_attribute: "hvac_modes",
        show_attribute: false,
        attribute: "hvac_modes",
        show_icon: true,

        show_background: true,
        show_arrow: false,
        state_background: false,
        show_name: false,
        hold_action: {
          action: "more-info"
        }
      },
      {

        attribute: "temperature",
        show_icon: false,
        show_background: false,
        show_arrow: false,
        state_background: false,
        show_name: false,
        show_attribute: true,

        scrolling_effect: false,
        tap_action: {
          action: "more-info"
        },
        hold_action: {
          action: "more-info"
        }
      }
    ],

    tap_action: {
      action: "more-info"
    },

    double_tap_action: {
      action: "toggle"
    },

    attribute: "current_temperature",
    show_icon: true,
    show_name: false,
    tap_to_slide: false,
    relative_slide: false,
    slider_live_update: false,
    slider_fill_orientation: slider_orientation,
    // state_content: [
    //   "current_temperature",
    // ],
    styles: `
      ${card.styles}
      ${slider_border(slider_orientation)}
      :host{
        width: 45px;
      }
      .bubble-range-slider.range-slider.fill-orientation-bottom{
        margin-bottom: ${icon.width + 4}px;
        height: calc(100% - ${icon.width + 4 + (2 * 46)}px);
      }

      .bubble-wrapper{
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: 94px 1fr auto ${icon.width}px;
        grid-template-areas: 
          "subbutton"
          "."
          "buttons"
          "icon";
      }
          .bubble-content-container{
            grid-area: icon;
          }

      .bubble-sub-button-container{
        gap: px;
        inset-inline-end: 0px;
        grid-area: subbutton;
        flex-direction: column;
      }
      .bubble-buttons-container{
        grid-area: buttons;
        display: flex;
      }
      .bubble-sub-button-container .bubble-sub-button{
        width: ${icon.width + 4}px;
        border-bottom: 4px solid black;
        border-radius: 0px;
        padding: 2px 4px 2px 4px;
        word-break: break-word;
        background-color: ${"${state == 'off' ? '" + color.inactive + "' : '" + color.active + "'}"}

        }
        
        .bubble-sub-button-container .bubble-sub-button *{
          align-items: center;
          align-content: center;
          font-size: ${fontSize.state} !important;
        }
      .bubble-range-fill.range-fill{
        box-shadow: ${"${state == 'off' ? '0px 0px 0px transparent' : '4px 0px 0px black'}"}

      }

      .large .bubble-icon-container{
        height: ${icon.width}px !important; 
        grid-area: icon;
        border-right: none !important;
        border-top: 4px solid black;
        border-radius: 0px 0px ${border.radius}px ${border.radius}px;
        width: 100%;
      }
      .bubble-name-container{
        display: none !important;
      }
    `
  };
  return card;
}
export function lcars_bubble_media(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false,
  small = false
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }

  var card = lcars_bubble_element_base(entity, config, colorDetails, small ? height : (height * 2) + 4, fontSize, border, { show: true, width: small ? height : (height * 2) + 4, bg_overwrite: null }, show_name, show_state,show_fullname);
  card = {
    ...card,
    card_type: "media-player",
    main_buttons_position: "default",
    button_type: "switch",
    main_buttons_full_width: true,
    rows: 1.719,
    sub_button: {
      bottom: [
        {
          entity: entity.entity_id,
          scrolling_effect: false,
          tap_action: {
            action: "perform-action",
            perform_action: "media_player.media_previous_track",
            target: {
              entity_id: entity.entity_id
            }
          },
          icon: "mdi:skip-previous"
        },
        {
          entity: entity.entity_id,
          icon: "mdi:skip-next",
          scrolling_effect: false,
          tap_action: {
            action: "perform-action",
            perform_action: "media_player.media_next_track",
            target: {
              entity_id: entity.entity_id
            }
          }
        },
        // {
        //   entity: entity.entity_id,
        //   sub_button_type: "slider",
        //   slider_fill_orientation: "left",
        //   scrolling_effect: false,
        //   show_background: true,

        // }
        {
          sub_button_type: "slider",
          show_attribute: true,
          attribute: "volume_level",
          show_icon: false,
          show_background: false,
          always_visible: true
        }
      ],
      // main: [
      // {
      //     sub_button_type: "slider",
      //     show_attribute: true,
      //     attribute: "volume_level",
      //     show_icon: false,
      //     show_background: false,
      //     always_visible: true
      // }
      // ]
    },
    hide: {
      power_button: false,
      volume_button: true,
      power_button: true,
      play_pause_button: false,
      volume_button: true,
      next_button: true,
      previous_button: true,
    },
    styles: `
      ${card.styles}
       .bubble-sub-button-bottom-container.groups-layout-inline {
        flex-direction: row;
        margin: 0;
        margin-left: ${small ? height : (height * 2) + 8}px;
        height: ${height + 4}px !important;
        width: calc(100% - ${small ? height : (height * 2) + 8}px);
        background: black;
        border-top: 4px solid black;
        }
        .bubble-sub-button-group{
          gap: 4px !important;
        }
        .bubble-wrapper.fixed-top .bubble-content-container{
          align-items: flex-start;
          background-color: ${"${state == 'playing' ? '" + color.active + "' : '" + color.inactive + "'}"};
          margin-top: 0px;

        }

        .bubble-media-info-container,
        .bubble-buttons-container.bubble-button-container{
          max-height: ${height}px;
          margin: 0px;
          
          }
          .bubble-media-info-container{
            margin-inline: 0px;
            padding: 4px 4px 4px 8px;
            }
            .bubble-buttons-container.bubble-button-container {
              border-left: 4px solid black;
              background: black;

            }
            .bubble-buttons-container.bubble-button-container .bubble-media-button.bubble-play-pause-button{
              width: ${height}px;
              border-top-left-radius: 0px;
              border-bottom-left-radius: 0px;
              background-color: ${"${state=='playing'?'" + color.active + "':'" + color.inactive + "'}"};
            }


      .bubble-sub-button.bubble-sub-button-1{
        background-color: ${"${state=='playing'?'" + color.active + "':'" + color.inactive + "'}"};
        flex-basis: ${height}px !important;
        flex-grow: 0;
        border-radius: 0px ;
        align-content: center;
        }
        .bubble-sub-button.bubble-sub-button-2{
          background-color: ${"${state=='playing'?'" + color.active + "':'" + color.inactive + "'}"};
          flex-basis: ${height}px !important;
          flex-grow: 0;
        border-radius: 0px;
       
      }
      .bubble-sub-slider-wrapper{
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
        }
        
        .bubble-sub-button-slider.slider-container.bubble-sub-button-slider-3{
          border-top-left-radius: 0px;
          border-bottom-left-radius: 0px;
      }
        .bubble-sub-button-slider.slider-container.bubble-sub-button-slider-3 .bubble-range-slider.range-slider{
          background-color: ${color.inactive};
          }
          .bubble-range-fill.range-fill.fill-orientation-left{
            box-shadow: inset -4px 0px 0px black;
        }
        .bubble-sub-button-icon,.bubble-media-button-icon{
        display: flex;
        align-items: center;
        }
    `
  }
  return card;
}
export function lcars_bubble_cover(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false,
  small = true
) {

  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  var card = lcars_bubble_element_base(entity, config, colorDetails, small ? height : (height * 2) + 4, fontSize, border, icon, true, true,show_fullname);
  card = {
    ...card,
    button_type: "slider",
    show_state: true,
    tap_to_slide: false,
    relative_slide: false,
    slider_live_update: true,
    slider_fill_orientation: "top",
    state_content: "state",
    invert_slider_value: true,
    sub_button: [
      {
        entity: entity.entity_id,
        icon: "mdi:window-shutter",
        tap_action: {
          action: "perform-action",
          target: {
            entity_id: entity.entity_id
          },
          perform_action: "cover.close_cover"
        },
        hold_action: {
          action: "more-info"
        },
        state_background: false,
        visibility: [],
        show_name: true,
        name: "ZU"
      },
      {
        entity: entity.entity_id,
        icon: "mdi:sun-angle",
        tap_action: {
          action: "perform-action",
          perform_action: "cover.set_cover_position",
          target: {
            entity_id: entity.entity_id
          },
          data: {
            position: 13
          }
        },
        visibility: [],
        state_background: false,
        show_name: true,
        name: "Sommer"
      },
      {
        entity: entity.entity_id,
        tap_action: {
          action: "perform-action",
          perform_action: "cover.open_cover",
          target: {
            entity_id: entity.entity_id
          }
        },
        icon: "mdi:window-shutter-open",
        state_background: false,
        show_background: true,
        visibility: [],
        name: "Auf",
        show_name: true
      }
    ],
    styles: `
      ${card.styles}
      .bubble-range-fill.range-fill{
        box-shadow: inset 0px -4px 0px ${"${state=='closed'?'" + color.active + "':'black'}"};
      }
      ${slider_icon_respect(icon)}

      .bubble-name-container.name-container{
          margin-left: ${(icon.width * 1.5) + 8}px;

        }

      .bubble-sub-button-container{
        height: 100%;
        background-color: transparent;
        position: absolute;
        
        right: 0px;
        width: calc(100% - ${icon.width + 4}px);
        flex-direction: column;
        align-items: stretch;
        padding-left: 0px;
        gap: 4px;
        display: grid;
        gap: 0px 0px; 
        ${small ? `
          grid-template-columns: ${(icon.width * 1.5)}px 1fr auto auto; 
          grid-template-rows: 1fr; 
          grid-template-areas: 
          "left . bottomright upright";
          
          `: `
          grid-template-columns: ${(icon.width * 1.5)}px 1fr auto; 
          grid-template-rows: 1fr 1fr; 
          grid-template-areas: 
            "left . upright"
            "left . bottomright";
          `}
      }

      .bubble-sub-button{
        width: 100%;
        border-radius: 0px 25px 25px 0px;
        height: 100%;
      }
        .bubble-sub-button-container .bubble-sub-button *{
          align-items: center;
          align-content: center;
          justify-content: flex-start;
          justify-items: flex-start;
          font-size: ${fontSize.state} !important;
        }
      .bubble-sub-button.bubble-sub-button-1{
        background-color: ${"${state=='open'?'" + color.inactive + "':'" + color.active + "'}"};
        grid-area: left;
        border-radius: 0px ;
        border-right: 4px solid black
      }
      .bubble-sub-button.bubble-sub-button-3{
      background-color: ${"${state=='open'?'" + color.active + "':'" + color.inactive + "'}"};
        grid-area: upright;
        border-left: 4px solid black;
        justify-content: flex-end;
        ${small ? `
          `: `
          border-bottom: 2px solid black;
          box-shadow: 20px 0px 0px black;
          `}
        }
        .bubble-sub-button.bubble-sub-button-2{
        background-color: ${color.inactive};
        border-left: 4px solid black;
        grid-area: bottomright;
        justify-content: flex-end;
        ${small ? `
          border-radius: 0px;
          `: `
          box-shadow: 20px 0px 0px black;
            border-top: 2px solid black;
          `}
      }
    `
  };
  return card;
}
export function lcars_bubble_details(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = 55,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  show_name = false,
  show_state = false,
  show_fullname=false
) {
  var colorDetails = {
    icon: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    },
    background: {
      active: color.active,
      inactive: color.inactive,
      stated: ""
    }
  }
  var card = lcars_bubble_element_base(entity, config, colorDetails,  height, fontSize, border, icon, true, true,show_fullname);
  card = {
    ...card,
    button_action:{
        tap_action:{ 
          action: "more-info"
        }
    },
  }
  return card;
}

export function lcars_bubble_element(entity,
  config = {},
  color = { inactive: "coral", active: "red", stated: "white" },
  height = null,
  fontSize = { name: "18px", state: "18px" },
  border = { leftRound: true, rightRound: true, radius: 25, radiusOverwrite: "" },
  icon = { show: true, right: false, width: 40, bg_overwrite: null },
  slider_orientation = "left",
  show_name = null,
  show_value = null,
  show_fullname=false,
  small=true
) {
  let targetHeight = height?height:45;
  let targetHeightSensor = height?height:30;
  try {

    const typeFromId = entity.entity_id.split(".")[0];
    switch (typeFromId) {
      case "switch":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      case "automation":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      case "input_boolean":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      case "light":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      case "button":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      case "scene":
        return lcars_bubble_toggle(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:false,show_fullname);

        break;
      //-----------
      case "select":
        return lcars_bubble_details(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:true,show_fullname);

        break;
      case "input_select":
        return lcars_bubble_details(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:true,show_fullname);

        break;
      case "text":
        return lcars_bubble_textinput(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:true,show_fullname);

        break;
      // case "event":
      //   return lcars_bubble_lozenge_button(entity.entity_id, config, color.inactive, color.active, true, "45px", "14px", true);

      //   break;
      case "climate":
        return lcars_bubble_climate(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:true,show_fullname);

        break;
      case "media_player":
        return lcars_bubble_media(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true, show_value?show_value:true,show_fullname,small);

        break;
      case "number":
        return lcars_bubble_numberslider(entity, config, color, targetHeight, fontSize, border, icon,show_name?show_name:true,show_value?show_value:true,show_fullname);

        break;

      case "input_number":
        return lcars_bubble_numberslider(entity, config, color, targetHeight, fontSize, border, icon,show_name?show_name:true,show_value?show_value:true,show_fullname);

        break;
      case "cover":
        return lcars_bubble_cover(entity, config, color, targetHeight, fontSize, border, icon,show_name?show_name:true,show_value?show_value:true,show_fullname,small);

        break;
      case "lock":
        return lcars_bubble_lock(entity, config, color, targetHeight, fontSize, border, icon,show_name?show_name:true,show_value?show_value:true,show_fullname);

        break;

      //Sensorartig
      case "sensor":
        console.log(entity);
        if (entity.labels.map(l => l.toLowerCase()).includes("lcars_sensor_slider")) {
          return lcars_bubble_sensor_slider(entity, config, color, targetHeightSensor, { name: null, state: null }, border, {show: icon.show, width: targetHeightSensor,bg_overwrite:null,right:false},show_name?show_name:true,show_value?show_value:true,show_fullname);

        } else {

          return lcars_bubble_sensor(entity, config, color, targetHeightSensor, { name: null, state: null }, border, {show: icon.show, width: targetHeightSensor,bg_overwrite:null,right:false},show_name?show_name:true,show_value?show_value:true,show_fullname);
        }
        break
      case "binary_sensor":
        console.log(entity, border);
        return lcars_bubble_binarysensor(entity, config, color, targetHeightSensor, { name: null, state: null }, border, {show: icon.show, width: targetHeightSensor,bg_overwrite:null,right:false},show_name?show_name:true,show_value?show_value:true,show_fullname);
        break
      case "update":
        return lcars_bubble_binarysensor(entity, config, color, targetHeightSensor, { name: null, state: null }, border, icon,show_name?show_name:true,show_value?show_value:true,show_fullname);

        break

      default:
        return lcars_bubble_details(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true,show_value?show_value:true,show_fullname);

        console.log(entity.name, { type: typeFromId, "platform": entity.platform, "id": entity.entity_id });
        break;
    }
  } catch (error) {
    console.error(error);
    return lcars_bubble_details(entity, config, color, targetHeight, fontSize, border, icon, show_name?show_name:true,show_value?show_value:true,show_fullname);

  }
}