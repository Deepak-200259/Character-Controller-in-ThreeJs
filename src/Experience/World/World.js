import Experience from "../Experience.js";
import Character from "./Character.js";
import CharacterController from "./CharacterController.js";
import Environment from "./Environment.js";
import Floor from "./Floor.js";
import Island from "./Island.js";
import Portal from "./Portal.js";
import WaterShader from "./Water.js";

export default class World {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;

    // Wait for resources
    this.resources.on("ready", () => {
      // Setup
      this.island = new Island();
      this.portal = new Portal();
      this.character = new Character();
      this.characterController = new CharacterController(
        this.island,
        this.character,
        this.experience.camera,
        this.character.animationsMap
      );
      this.water = new WaterShader();
      this.environment = new Environment();
    });
  }

  update() {
    if (this.island) this.island.update();
    if (this.portal) this.portal.update();
    if (this.water) this.water.update();
    this.characterController && this.characterController.update();
  }
}
