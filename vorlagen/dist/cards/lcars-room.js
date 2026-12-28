import { lcars_bubble_info } from "../utils/at_lcars_bubble_info.js";
import { entitiesIn } from "../utils/entity-filter.js";
import { Card, EntityManager } from "../utils/entity-manager.js";
import { lcars_bubble_base, lcars_bubble_lozenge } from "../utils/lcars-buttons-bubble.js";
import { lcars_mini_graph, lcars_climate_bubble } from "../utils/at_lcars_bubble_climate.js";
import { RoomCard } from "../utils/room.js";
import { scrollbar } from "../utils/scrollbar.js";
import { lcars_bubble_lozenge_media } from "../utils/at_lcars_bubble_media.js";
import { lcars_bubble_element, lcars_bubble_sensor } from "../utils/at_lcars_bubble_element.js";
class AtLcarsRoom extends RoomCard {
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
      <div class="rooms"></div>
      <div class="side"></div>
      <div class="corner"></div>
      <div class="actionborder"></div>
      <div class="content">
          <div class="locks"></div>
          <div class="power"></div>
          <div class="climate"></div>
          <div class="trv"></div>
          <div class="covers"></div>
          <div class="mediaplayer"></div>
      
      </div>
      <div class="infoborder"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="title">
        <div class="fill"></div>
        <span>${this.config.room}</span>
        <div class="end"></div>
      </div>
      <div class="graph"></div>
      <div class="grid"></div>
      <div class="buttons"></div>
      <div class="actionborder"></div>
    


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
    //------------------------------------------------------------------
    //Buttons
    Array.from(new Set([
      ...this.em.roomEntities.filter(e => e.labels.includes("lcars_room_control") && e.entity_id.startsWith("lock.")),
    ])).forEach(e => {
      
      try {
        this._addCard(".locks", 'bubble-card', `power${e}`,
          lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left"),
          e.entity_id
        );
      } catch (error) {
        console.warn("error adding switch", e, error);
      }
    });
    //------------------------------------------------------------------
    //Buttons
    Array.from(new Set([

      ...this.em.roomEntities.filter(e => e.labels.includes("powertoggle")),
      ...this.em.roomEntities.filter(e => e.labels.includes("licht")),
      ...this.em.roomEntities.filter(e => e.labels.includes("lcars_room_control") && e.entity_id.startsWith("lock.")==false),
      ...this.em.roomEntities.filter(e => e.labels.includes("button"))
    ])).forEach(e => {
      
      try {
        this._addCard(".power", 'bubble-card', `power${e}`,
          lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,true,false,false),
          e.entity_id
        );
      } catch (error) {
        console.warn("error adding switch", e, error);
      }
    });
    //------------------------------------------------------------------
    //Climate
    try {
      
      if (!!this.em.roomClimate) {
        [
          ...this.em.roomEntities.filter(e => e.labels.includes("thermostat"))
          // ...this.em.roomClimates
        ].forEach(e => {
          this._addCard(".climate", 'bubble-card', `climate${e}`,
            lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left"),
          e.entity_id
          );
        });
      }
    } catch (e) {
      console.error("error adding climates", e)
    }
    //------------------------------------------------------------------
    //Thermostate
    try {
      [
        // ...this.em.roomTrvs
          ...this.em.roomEntities.filter(e => e.labels.includes("heizung"))

      ].forEach(e => {
        this._addCard(".climate", 'bubble-card', `trv${e}`,
          lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left"),
          e.entity_id
        );
      });
    } catch (e) {
      console.error("error adding trvs", e)
    }

    //------------------------------------------------------------------
    //Covers
    try {
      [
        // ...this.em.roomCover
          ...this.em.roomEntities.filter(e => e.labels.includes("cover"))

      ].forEach(e => {
        this._addCard(
          ".covers",
          'bubble-card',
          `climate${e}`,
          lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false,false),
          e.entity_id
        );

      });
    } catch (e) {
      console.error("error adding covers");
    }
    //------------------------------------------------------------------
    // Media player
    try {
      [

        ...this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("mediaplayer"))
      ].forEach(e => {
        this._addCard(
          `.mediaplayer`,
          "bubble-card",
          `media${e.entity_id}`,
          lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: "12px", state:"14px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false,false),
          e.entity_id
        );

          
      });
    } catch (e) {

      console.error("error adding media player",e);
    }
    //------------------------------------------------------------------

    if (!!this._dc?.use_mini_graph_card) {

      //------------------------------------------------------------------
      let valveOpen = this.em.roomEntities.filter(e => e.labels.map(l => l.toLowerCase()).includes("valve_open")).map(e => e.entity_id);
      if (!!this.em.roomClimate) {
        try {
          this._addCard(
            ".graph",
            'mini-graph-card',
            `graph`,
            lcars_mini_graph(this.em.roomClimate, this.em.roomTrvs, this.em.outsideShadow.entity_id, this.em.outsideSun.entity_id, valveOpen),
            this.em.roomClimate
          );
        } catch (e) {
          console.error("error adding graph", e)
        }
      }
    }

    let addedInfos = [];
    [
      ...this.em.roomInfos
    ].forEach(e => {
      try {
        if (addedInfos.includes(e.entity_id) == false) {

          addedInfos.push(e.entity_id);
          this._addCard(".grid", 'bubble-card', `grid${e.entity_id}`,
            lcars_bubble_sensor(e, this._dc,{inactive: this.em.color3,active: this.em.color1},20, {name: "12px", state:"17px"},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:20,bg_overwrite:null},true,true),
          e.entity_id
          );
        }

      } catch (error) {
        console.error("error adding info", e, error)
      }
    });


  }



  getCardSize() {
    return 3;
  }
}

customElements.define("at-lcars-room", AtLcarsRoom);