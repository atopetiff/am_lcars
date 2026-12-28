
import { Card, EntityManager } from "../utils/entity-manager.js";
import { lcars_bubble_input, lcars_bubble_lozenge, lcars_bubble_lozenge_button } from "../utils/lcars-buttons-bubble.js";
import { RoomCard } from "../utils/room.js";
import { font, scrollbar } from "../utils/scrollbar.js";
import { lcars_bubble_seperator } from "../utils/at_lcars_bubble_seperator.js";
import { lcars_bubble_element } from "../utils/at_lcars_bubble_element.js";
class AtLcarsRoomAll extends RoomCard {
  constructor() {
    super();
    this.old = null;
    this.changeTracker = [];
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

      </div>
      <div class="infoborder"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="title">
        <div class="fill"></div>
        <span>${this._config.room}</span>
        <div class="end"></div>
      </div>
      <div class="grid">
        <div class="light">
          <h2>Licht</h2>
        </div>
        <div class="powerToggles">
          <h2>PowerToggles</h2>
        </div>
        <div class="button">
          <h2>Buttons</h2>
        </div>
        <div class="floorview">
          <h2>Floor View</h2>
        </div>
        <div class="roomcontrol">
          <h2>Room Control</h2>
        </div>
        
        <div class="windows">
          <h2>Fenster</h2>
        </div>
        <div class="batteries">
          <h2>Battery</h2>
        </div>
        <div class="climates">
          <h2>Klima</h2>
        </div>
        <div class="trvs">
          <h2>TRVs</h2>
        </div>

        <div class="info">
          <h2>Info</h2>
        </div>
        <div class="config">
          <h2>Config</h2>
        </div>
       
      </div>
      <div class="buttons"></div>
      <div class="actionborder"></div>
    


    </ha-card>
    `;
  }

  get css_addon() {
    return `
    .devices,.direct{
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
     .content>.power>*{
      flex-basis: 300px;
    }

    .grid{
      flex-direction: column;
      flex-wrap: nowrap
    }
    .grid>*{
      display: flex;
      flex-direction: column;
      gap: 4px;
      height: unset !important;
      
    }
    .grid h2{
    margin: 0px;
    }

    
    
    /*.grid>*>*{
    height: 45px;
    }*/

    .content{

    scroll-snap-type: y mandatory;
    scroll-snap-align: center;
    border-top-left-radius: 10px;
    }
    .content>*{
    height: 90%;
    }

    .content .allgroup{
      max-height: 90%;
      scroll-snap-align: start;
      /*border-bottom: 5px solid ${this.em.color3};
      border-right: 20px solid ${this.em.color3};*/
      border-bottom-right-radius: 25px;
      border-top-right-radius: 0px;
      display: grid;
      grid-template-rows: auto 1fr;
      grid-template-columns: 1fr;
      grid-template-areas:
        "title"
        "content";
      background-color: ${this.em.color3};
      position: relative;
      padding-right: 24px;
      padding-bottom: 10px;
      
      }
      .content .allgroup:after{
        content: "";
        background-color: black;
        position: absolute;
        width: calc(100% - 20px);
        height: calc(100% - 31px);
        border-top-right-radius: 20px;
        border-bottom-right-radius: 10px;
        top: 25px;
        left: 0px;

      }

       .content .allgroup .allgroup-all{
        position: relative;
        }
        .content .allgroup .allgroup-all:after{
          content: "";
          background-color: black;
          position: absolute;
          width: 100%;
          height: 1.5rem;
          border-top-right-radius: 20px;
          z-index: 5;
          }
          
          
          
          .content .allgroup .allgroup-title{
            grid-area: title;
            z-index:10;
            background: black;
            margin-right: -24px;
            margin-bottom: 6px;
            z-index: 10;
            }
            .content .allgroup .allgroup-content{
              border-radius: 15px 9px 15px 0px;
        grid-area: content;
        z-index:1;

    }
    
    .content .allgroup .allgroup-content{
      overflow-y: auto;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .content .allgroup .allgroup-content>*{
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 0px 0px 0px 4px;
    }
      .content .allgroup .allgroup-content>*>*{
        /*flex-basis: 45px;*/
      }
      .grouptitle{
        text-transform: uppercase;
        font-weight: bold;
        color: ${this.em.color3};
        border-left: 15px solid ${this.em.color3};
        border-right: 15px solid ${this.em.color3};
        font-family: 'Antonio', monospace, Arial, sans-serif;
        font-size: 1.5rem;
        flex-basis: 0.9em !important;
        border-radius: 0.5em;
        line-height: 0.8em;
        padding: 0px 0.5em 0px 0.5em;
        position: sticky;
        top:0px;
        z-index: 10;
        background: black;
      }
    `;
  }

  addSection(name,parentSelector,subgroups=[]){
    const card = this.querySelector(parentSelector);

    const allgroup = document.createElement("div");
    allgroup.id = `S${name}`;
    allgroup.classList.add("allgroup");
    
    const title = document.createElement("div");
    title.id = "title-"+name;
    title.classList.add("allgroup-title");
    allgroup.appendChild(title);
    
    const content = document.createElement("div");
    content.id = "content-"+name
    content.classList.add("allgroup-content");
    
    
    
    subgroups.forEach(s=>{
      const group = document.createElement("div");
      group.id = s+"-"+name
      group.classList.add("allgroup-all");
      const grouptitle=document.createElement("div");
      grouptitle.textContent =s;
      grouptitle.classList.add("grouptitle");
      group.appendChild(grouptitle);
      content.appendChild(group);


    });

    allgroup.appendChild(content);



      document.body.appendChild(allgroup);

      card.appendChild(allgroup);
  }
  _render() {

    this.innerHTML = `
        <style>
            ${font()}
            ${scrollbar(this.em.color1, this.em.color2, this.em.color3, this.em.color4)}
            ${this.css_mobile_new(this.em.color1, this.em.color2, this.em.color3, this.em.color4, "2fr", false)}
            ${this.css_tablet(this.em.color1, this.em.color2, this.em.color3, this.em.color4, "300px", false)}
            ${this.css_addon}
        </style>
        ${this.html_new}
      `;
    var type = this.em.area.area_id == this._dc.music_area ? 'music_all' : 'all'

    this.setupLayout(type, this._dc?.music_assistant_path);



    //------------------------------------------------------------------
    //Buttons
    [
      ...this.em.roomEntities.filter(e => e.labels.includes("config"))
    ].forEach(e => {
      this._addCard(".config", 'bubble-card', `config${e.entity_id}`,
        // lcars_bubble_lozenge_button(e, this._dc, this.em.color3, this.em.color1, false, "45px", "14px", true),
        lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
                  e.entity_id
      );
    });

    //------------------------------------------------------------------
    //corner side
    // const graph = this.querySelector(".graph");
    // const graphCard = document.createElement('mini-graph-card');
    // // thilcars_mini_graph(this._config.climate[0], this._config.trv[0], this._config.outside_shadow, this._config.outside_sun));
    // graph.appendChild(graphCard);
    // graphCard.hass = this._hass;


    // const card = this.querySelector(".direct");

    // const details = document.createElement("details");
    // details.id = "mein-details";

    // const summary = document.createElement("summary");
    // summary.id = "mein-summary";
    // //summary.textContent = "Details anzeigen";

    // details.appendChild(summary);

    // document.body.appendChild(details);

    // card.appendChild(details);

    //--------Helpers---------------------------------------------------------------------------------------
    
    this.addSection("helpers",".content",["all"])
    this._addCard("#title-helpers", 'bubble-card', `directtext`,
      lcars_bubble_seperator("Helpers", this.em.color3, true, false, 25, "/config/helpers"),
      null, false
    );
    
    let configs = this.em.roomEntities.filter(e => e.area_id != null && e.labels.map(l => l.toLowerCase()).some(l => l == "config") == false);
    let automations = configs.filter(e => e.platform == "automation");
    
    let scenes = configs.filter(e => e.entity_id.startsWith("scene."));
    let scripts = configs.filter(e => e.platform == "script");
    configs = configs.filter(e => [
      ...automations,
      ...scripts,
      ...scenes
    ].some(a => a.entity_id == e.entity_id) == false);
    
    
    configs.forEach(e => {
      // console.log("helper",e);
      this._addCard("#all-helpers", 'bubble-card', `dev${e.entity_id}`,
        // lcars_bubble_lozenge_button(e.entity_id, this._dc, this.em.color3, this.em.color4, false, "45px", "14px", true),
        lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
          e.entity_id
      );
      // lcars_bubble_input(e,this._dc,{active:this.em.color1,inactive:this.em.color3},"45px",{name: "14px", state:"14px"},{leftRound:true, rightRound: true,radius:25},{show: true, width:45 },true,true,100,"left")
    });
    
    
    //--------Scenes---------------------------------------------------------------------------------------
    
    this.addSection("scenes",".content",["all"])
    this._addCard("#title-scenes", 'bubble-card', `scripttext`,
      lcars_bubble_seperator("Scenes", this.em.color3, true, false, 25, "/config/scene/dashboard"),
      null, false
    );
    
    
    scenes.forEach(e => {
      this._addCard("#all-scenes", 'bubble-card', `dev${e.entity_id}`,
        // lcars_bubble_lozenge_button(e.entity_id, this._dc, this.em.color3, this.em.color4, false, "45px", "14px", true),
        lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
          e.entity_id
      );
    });

    //-------scripts--------------------------------------------------------------------------------------
    
    this.addSection("scripts",".content",["all"])
    this._addCard("#title-scripts", 'bubble-card', `scripttext`,
      lcars_bubble_seperator("Scripts", this.em.color3, true, false, 25, "/config/script/dashboard"),
      
      null, false
    );
    
    scripts.forEach(e => {
      this._addCard("#all-scripts", 'bubble-card', `dev${e.entity_id}`,
        // lcars_bubble_lozenge_button(e.entity_id, this._dc, this.em.color3, this.em.color4, false, "45px", "14px", true),
        lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
          e.entity_id
      );
    });
    
    //------automations
    
    
    this.addSection("automations",".content",["all"])
    this._addCard("#title-automations", 'bubble-card', `automationstext`,
      lcars_bubble_seperator("Automations", this.em.color3, true, false, 25, "/config/automation/dashboard"),
null, false
    );

    automations.forEach(e => {
      this._addCard("#all-automations", 'bubble-card', `dev${e.entity_id}`,
        // lcars_bubble_lozenge_button(e.entity_id, this._dc, this.em.color3, this.em.color4, false, "45px", "14px", true),
        lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
          e.entity_id
      );
    });

    //------DEVICES----------------------------------------------------


    this.em.roomDevices.forEach(rd => {
      const device = this.em.devices.find(d => d.id == rd);

      // const card = this.querySelector(".devices");

      // const deviceDiv = document.createElement("div");
      // deviceDiv.id = rd;
      // deviceDiv.classList.add("device");

      // const uncategorized = document.createElement("div");
      // uncategorized.id = rd+"uncat";
      // //summary.textContent = "Details anzeigen";

      // deviceDiv.appendChild(uncategorized);

      // document.body.appendChild(deviceDiv);

      // card.appendChild(deviceDiv);

      this.addSection(rd,".content",["sensor","diagnostic","configuration","all"])

      //----------------------
      // const card = this.querySelector(".devices");

      // card.appendChild(document.createElement(device.name));

      const deviceUrl = "/config/devices/device/" + device.id;
      this._addCard(`#title-${rd}`, 'bubble-card', `configtext`,
        lcars_bubble_seperator(device.name, this.em.color3, true, false, 25, deviceUrl),
        null, false
      );
      const deviceEntities= this.em.entities.filter(e => e.device_id == rd)
      // console.log(device.name,deviceEntities);
      
      deviceEntities.forEach(e => {
        var targets = [];
        [
          { label: "config", target: ".config" },
          { label: "battery", target: ".batteries" },
          { label: "info", target: ".info" },
          { label: "powertoggle", target: ".powerToggles" },
          { label: "licht", target: ".light" },
          { label: "heizung", target: ".trvs" },
          { label: "thermostat", target: ".climates" },
          { label: "fenster", target: ".windows" },
          { label: "button", target: ".button" },
          { label: "floorview", target: ".floorview" },
          { label: "roomcontrol", target: ".roomcontrol" },
        ].forEach(c => {
          if (e.labels.includes(c.label)) {
            targets.push(c.target);
          }
        });
        if (targets.length == 0) {
          switch (e.entity_category) {
            case "diagnostic":
              targets.push(`#diagnostic-${rd}`);
              
              break;
            case "config":
              targets.push(`#configuration-${rd}`);
              
              break;
          
              default:
                switch (true) {
                  case (e.entity_id.startsWith("binary_sensor.") || e.entity_id.startsWith("sensor.")):
                  targets.push(`#sensor-${rd}`);
                  
                  break;
                  
                  default:
                  targets.push(`#all-${rd}`);
                  break;
              }
              break;
          }
          
        }
        targets.forEach(t => {

          this._addCard(t, 'bubble-card', `${t}${rd}${e.entity_id}`,
            // lcars_bubble_lozenge_button(e.entity_id, this._dc, this.em.color3, this.em.color4, false, "45px", "14px", true),
            lcars_bubble_element(e, this._dc,{inactive: this.em.color3,active: this.em.color1}, null, {name: null, state:null},{leftRound: true, rightRound:true,radius:25},{show: true,right:false,width:42,bg_overwrite:null},"left",null,null,false),
          e.entity_id
          );

        });
      })


    });


  }



  getCardSize() {
    return 3;
  }
}

customElements.define("at-lcars-room-all", AtLcarsRoomAll);