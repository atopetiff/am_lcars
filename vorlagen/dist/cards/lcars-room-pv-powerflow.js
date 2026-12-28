import { lcars_bubble_info } from "../utils/at_lcars_bubble_info.js";
import { entitiesIn } from "../utils/entity-filter.js";
import { Card, EntityManager } from "../utils/entity-manager.js";
import { lcars_bubble_base, lcars_bubble_lozenge } from "../utils/lcars-buttons-bubble.js";
import { lcars_mini_graph, lcars_climate_bubble } from "../utils/at_lcars_bubble_climate.js";

import { scrollbar } from "../utils/scrollbar.js";
import { lcars_bubble_lozenge_media } from "../utils/at_lcars_bubble_media.js";
import { lcars_bubble_sensor_numeric_ok_when_greater_zero, lcars_bubble_sensor_slider, lcars_mini_graph_pv } from "../utils/at_lcars_bubble_pv_sensors.js";
import { RoomPvCard } from "../utils/room-pv.js";
class AtLcarsRoomPv extends RoomPvCard {
  constructor() {
    super();
  }



  set hass(hass) {

    // Erstes Mal: nur speichern und initial rendern

    if (!this.em && !!this._config) {

      this.em = new EntityManager(hass, this.config);
      this.em.fillRoom(this._config.area_id)

      this._render();

      return;
    }
    this.em.updateHass(hass);

  }

  get html_new() {
    return `
    <ha-card class="room">

      <div class="net_out"></div>
      <div class="net_out2"></div>
      <div class="battery_state"></div>
      <div class="battery_load"></div>
      <div class="net_in"></div>
      <div class="pv"></div>
      <div class="strings"></div>
      <div class="c1"></div>
      <div class="battery_unload"></div>
      <div class="house"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="etages"></div>
      <div class="rooms"></div>
      <div class="buttons"></div>
      <div class="actionborder"></div>
      <div class="control"></div>
      <div class="l1"></div>
      <div class="corner"></div>
      <div class="side"></div>

    </ha-card>
    `;
  }

  _render() {


    this.innerHTML = `
        <style>
            
            ${scrollbar(this.em.color1, this.em.color2, this.em.color3, this.em.color4)}
            ${this.css_mobile_new(this.em.color1, this.em.color2, this.em.color3, this.em.color4)}
            ${this.css_tablet(this.em.color1, this.em.color2, this.em.color3, this.em.color4)}
        </style>
        ${this.html_new}
      `;

    this.setupLayout("control");

    const net_in = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_net_in"));
    const battery_unload = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_battery_unload"));
    const battery_state = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_battery_state"));
    const strings = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_string_power"));
    console.log("string", strings);
    const pv_power = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_power"));
    const house = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_house"));
    const battery_load = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_battery_load"));
    const net_out = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("lcars_pv_net_out"));

          net_in.forEach(e => {
            this._addCard(`.net_in`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color1, active: this.em.color3 },
                "25px",
                { name: "14px", state: "16px" },
                { leftRound: false, rightRound: true, radius: 25 },
                { show: true, width: 40, right: false, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });
          battery_unload.forEach(e => {
            this._addCard(`.battery_unload`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color1, active: this.em.color3 },
                "25px",
                { name: "14px", state: "18px" },
                { leftRound: false, rightRound: false, radius: 25 },
                { show: true, width:40, right: false, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });
          battery_state.forEach(e => {
            this._addCard(`.battery_state`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color1, active: this.em.color3 },
                "25px",
                { name: "14px", state: "18px" },
                { leftRound: false, rightRound: false, radius: 25,radiusOverwrite:"0px 0px 25px 0px" },
                { show: true, width:40, right: false, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });
          strings.forEach(e => {
            const max_string_power_label = e.labels.map(l => l.toLowerCase()).find(l => l.startsWith("lcars_pv_power_max_watt_"));
            const max_string_power = max_string_power_label ? max_string_power_label.replace("lcars_pv_power_max_watt_", "") : 5000;
            console.log("power string", { "label": max_string_power_label, "max_power": max_string_power });
            this._addCard(`.strings`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_slider(e.entity_id,
                this._dc,
                {active: this.em.color1, inactive:this.em.color4},
                "30px",
                {name:"14px", state:"18px"},
                {leftRound: false,rightRound:true,radius:25,radiusOverwrite: null},
                {show:true,right:false,width:35,bg_overwrite: null},
                false, max_string_power, "left"),
              e.entity_id
            );
            // this._addCard(`.strings`, 'bubble-card', `${e.entity_id}`,
            //       lcars_bubble_pv_power(e.entity_id, this._dc, this.em.color4, this.em.color1, "45px", "14px", true, false, "25px 0px 0px 25px", true, 35),
            //       e.entity_id
            //     );
          });
          pv_power.forEach(e => {
            const max_power_label = e.labels.map(l => l.toLowerCase()).find(l => l.startsWith("lcars_pv_power_max_watt_"));
            const max_power = max_power_label ? max_power_label.replace("lcars_pv_power_max_watt_", "") : 10000;
            console.log("power string", { "label": max_power_label, "max_power": max_power });
            this._addCard(`.pv`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_slider(e.entity_id,
                this._dc,
                {active: this.em.color1, inactive:this.em.color4},
                "25px",
                {name:"14px", state:"18px"},
                {leftRound: false,rightRound:false,radius:25,radiusOverwrite: null},
                {show:true,right:false,width:25,bg_overwrite: null},
                false, max_power, "right"),
              e.entity_id
            );
            // this._addCard(`.pv`, 'bubble-card', `${e.entity_id}`,
            //       lcars_bubble_pv_power(e.entity_id, this._dc, this.em.color4, this.em.color1, "45px", "14px", true, false, "0px 0px 0px 0px"),
            //       e.entity_id
            //     );
          });
          house.forEach(e => {
            console.log(e);
            this._addCard(`.house`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color4, active: this.em.color2 },
                "25px",
                { name: "14px", state: "18px" },
                { leftRound: false, rightRound: false, radius: 25 },
                { show: true,width:35, right: true, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });
          battery_load.forEach(e => {
            this._addCard(`.battery_load`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color1, active: this.em.color3 },
                "25px",
                { name: "14px", state: "18px" },
                { leftRound: false, rightRound: false, radius: 25 },
                { show: true, width:20, right: false, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });
          net_out.forEach(e => {
            this._addCard(`.net_out`, 'bubble-card', `${e.entity_id}`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color4, active: this.em.color1 },
                "25px",
                { name: "14px", state: "18px" },
                { leftRound: false, rightRound: true, radius: 25 },
                { show: true, width:20, right: true, bg_overwrite: null }, false
              ),
              e.entity_id
            );
            this._addCard(`.net_out2`, 'bubble-card', `${e.entity_id}2`,
              lcars_bubble_sensor_numeric_ok_when_greater_zero(
                e.entity_id,
                this._dc,
                { inactive: this.em.color4, active: this.em.color1 },
                "10px",
                { name: "1px", state: "1px" },
                { leftRound: false, rightRound: false, radius: 25 },
                { show: false, width:20, right: true, bg_overwrite: null }, false
              ),
              e.entity_id
            );
          });


    // //------------------------------------------------------------------
    // //Buttons
    // Array.from(new Set([
    //   ...this.em.roomLights,
    //   ...this.em.roomPowers,
    //   ...this.em.roomEntities.filter(e => e.labels.includes("lcars_room_control")).map(e => e.entity_id),
    //   ...this.em.roomEntities.filter(e => e.labels.includes("button")).map(e => e.entity_id)
    // ])).forEach(e => {

    //   try {
    //     this._addCard(".power", 'bubble-card', `power${e}`,
    //       lcars_bubble_lozenge(e, this._dc, this.em.color3, this.em.color1, false, "45px", "14px"),
    //       e
    //     );
    //   } catch (error) {
    //     console.warn("error adding switch", e, error);
    //   }
    // });
    // //------------------------------------------------------------------
    // //Climate
    // try {

    //   if (!!this.em.roomClimate) {
    //     [
    //       ...this.em.roomClimates
    //     ].forEach(e => {
    //       this._addCard(".climate", 'bubble-card', `climate${e}`,
    //         lcars_climate_bubble(e, this._dc, this.em.color1, this.em.color3,),
    //         e
    //       );
    //     });
    //   }
    // } catch (e) {
    //   console.error("error adding climates", e)
    // }
    // //------------------------------------------------------------------
    // //Thermostate
    // try {
    //   [
    //     ...this.em.roomTrvs
    //   ].forEach(e => {
    //     this._addCard(".climate", 'bubble-card', `trv${e}`,
    //       lcars_climate_bubble(e, this._dc, this.em.color1, this.em.color3,),
    //       e
    //     );
    //   });
    // } catch (e) {
    //   console.error("error adding trvs", e)
    // }

    // //------------------------------------------------------------------
    // //Covers
    // try {
    //   [
    //     ...this.em.roomCover
    //   ].forEach(e => {
    //     this._addCard(
    //       ".covers",
    //       'at-lcars-cover',
    //       `climate${e}`,
    //       {
    //         type: "custom:at-cover",
    //         dashboardConfig: this._dc,
    //         entity: e,
    //         color1: this.em.color1,
    //         color2: this.em.color2,
    //         color3: this.em.color3,
    //         color4: this.em.color4
    //       },
    //       e
    //     );

    //   });
    // } catch (e) {
    //   console.error("error adding covers");
    // }
    // //------------------------------------------------------------------
    // // Media player
    // try {
    //   [

    //     ...this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("mediaplayer"))
    //   ].forEach(e => {
    //     this._addCard(
    //       `.mediaplayer`,
    //       "bubble-card",
    //       `media${e.entity_id}`,
    //       lcars_bubble_lozenge_media(e.entity_id, this._dc, this.em.color3, this.em.color1, false, "45px", "14px", true),
    //       e.entity_id);

          
    //   });
    // } catch (e) {

    //   console.error("error adding media player",e);
    // }
    // //------------------------------------------------------------------

    // if (!!this._dc?.use_mini_graph_card) {

    //   //------------------------------------------------------------------

    //   if (!!pv_power[0]) {
    //     try {
    //       this._addCard(
    //         ".graph",
    //         'mini-graph-card',
    //         `graph`,
    //         lcars_mini_graph_pv(pv_power, house, net_in),
    //         pv_power[0].entity_id
    //       );
    //     } catch (e) {
    //       console.error("error adding graph", e)
    //     }
    //     try {
    //       this._addCard(
    //         ".graph",
    //         'mini-graph-card',
    //         `graph2`,
    //         lcars_mini_graph_pv(pv_power, house, net_in),
    //         pv_power[0].entity_id
    //       );
    //     } catch (e) {
    //       console.error("error adding graph", e)
    //     }
    //   }
    // }

    // let addedInfos = [];
    // [
    //   ...this.em.roomInfos
    // ].forEach(e => {
    //   try {
    //     if (addedInfos.includes(e.entity_id) == false) {

    //       addedInfos.push(e.entity_id);
    //       this._addCard(".grid", 'bubble-card', `grid${e.entity_id}`, lcars_bubble_info(e, this.em.color1, "#e0e0e0ff", true, true, 20), e.entity_id);
    //     }

    //   } catch (error) {
    //     console.error("error adding info", e, error)
    //   }
    // });


  }



  getCardSize() {
    return 3;
  }
}

customElements.define("at-lcars-room-pv", AtLcarsRoomPv);