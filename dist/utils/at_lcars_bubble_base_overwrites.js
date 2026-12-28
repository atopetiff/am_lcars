export function lcars_bubble_base_all_css(type = "input",
  color = {
    bubble_default_color: "blue",
    bubble_button_main_background_color: "red",
    bubble_button_icon_background_color: "transparent",
    bubble_sub_button_background_color: "#ffffffaa",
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
  }) {

  
  const baseCss = `
      :host{
        height: 100%;
        min-height: ${height};
      }
      .type-custom-bubble-card, .bubble-container {
        height: 100% !important;
      }
      .bubble-main-icon {
        color: black !important;
        opacity: 1 !important;
      }
      * {
        height: 100% !important;
        
        --row-height: ${height};
        
        --bubble-icon-color: black;
        --bubble-default-color: ${color.bubble_default_color};
        --bubble-button-main-background-color: ${color.bubble_button_main_background_color};
        --bubble-sub-button-background-color: violet;

        --primary-text-color: black;
        --ha-font-family-body: 'Antonio', monospace, Arial, sans-serif;
        --bubble-button-icon-background-color: ${color.bubble_button_icon_background_color};
        
        text-transform: uppercase;
        box-sizing: border-box;
        --mdc-icon-size: ${icon.width -15}px;

      }
     

      .bubble-name-container {
        margin: 0px;
        white-space: pre-wrap;
        word-wrap: break-word;
            }
      

      .bubble-name {
        font-size: ${fontSize.name};
        font-weight: 600;
        font-family: 'Antonio', monospace, Arial, sans-serif;

      }      


      .bubble-state {
        font-size: ${fontSize.state};
        font-weight: 500;
        color: var(--primary-text-color);
        font-family: 'Antonio', monospace, Arial, sans-serif;
        opacity: 1;

      }

  `;
  return baseCss;
}
export function lcars_bubble_base_css(type = "input",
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
  }) {

  let icon_bg = icon.bg_overwrite ? "${state == 'on' ? '" + color.active + "' : '" + icon.bg_overwrite + "'}" : (type == "input" ? color.active : color.active);
  
  let nameContainerPaddingLeft = `${border.leftRound?border.radius-10:4}px`;
  let nameContainerPaddingRight = `${border.rightRound?border.radius-10:4}px`;
  // switch (true) {
  //   case border.leftRound && icon.right==true:
  //     nameContainerPaddingLeft = (border.radius-10)+"px";
    
  //   case border.rightRound && icon.right==false:
  //     nameContainerPaddingRight = (border.radius-10)+"px";
  //     break;

  //   default:
  //     break;
  // }
  const baseCss = `
      ${lcars_bubble_base_all_css(type, {
    bubble_default_color: color.active,
    bubble_button_main_background_color: type == "input" || !color.stated ? color.inactive : color.stated,
    bubble_button_icon_background_color: type == "input" || !color.stated ? icon_bg : color.stated,
    bubble_sub_button_background_color: "#ffffffaa",
  }, height, fontSize, border, icon)}
     
      * {
        ${type == "input" || !color.stated ? "" : `--stated-color: ${color.stated};`}  
      }
      .bubble-icon-container, .large.bubble-icon-container {
        /*sensoren setzen icon nicht ab*/
        border-${icon.right?"left":"right"}: ${type == "input" ? 4 : 2}px solid black;
        margin: 0 !important;
        position: relative;
        flex-grow:0;
        top: 0;
        height: 100%;
        width: ${icon.width}px;
        min-width: ${icon.width}px !important;
        min-height: unset !important;
      }
      .bubble-main-icon{
        display: flex;
        align-items: center;
      }
     
      .bubble-state{
        order:1;
      }
      .bubble-name{
        order:2;
      }
      .bubble-state,.bubble-name {
      padding: 2px ${nameContainerPaddingRight} 2px ${nameContainerPaddingLeft};
      opacity: 1;
      word-break: break-word;
      align-content: center;
      }
      .bubble-sub-button-container, .bubble-buttons-container{
        display: none !important;
      }
  `;
  return baseCss;
}
export function lcars_bubble_base_css_extra_mode(config = {},
  color = {
    inactive: "coral",
    active: "red",
    stated: "white"
  }) {
  let extraModeCss = "";
  if (!!config.colorblind) {
    let cbborder = color.stated ? color.stated : "${state == 'off' ? '" + color + "' : '" + color_active + "'}"
    extraModeCss = `
        ${extraModeCss}
        .bubble-background{
            box-shadow: inset 0px 0px 0px 5px ${cbborder} !important;
            opacity: 1 !important;
        }
        .bubble-wrapper{
            background-color: black !important;
        }
        *{
            --primary-text-color: white;
        }
    `;
  }
  return extraModeCss;
}