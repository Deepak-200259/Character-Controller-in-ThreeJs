import Experience from "../Experience.js";
import * as THREE from "three";
import {
  TPKeyboardPointerLockControls,
  PhysicsControlsHelper,
} from "three-game-controls";
export default class CharacterController {
  constructor(island, character, camera, animations) {
    this.experience = new Experience();
    this.resources = this.experience.resources;
    this.island = island;
    // this.clock = new THREE.Clock();
    this.character = character;
    this.camera = camera;
    this.animations = animations;
    console.log(island, character, camera, animations);

    this.setupController();
  }

  setupController() {
    this.characterController = new TPKeyboardPointerLockControls(
      this.character.model,
      this.experience.canvas,
      this.island.model,
      {
        IDLE: this.resources.items.idleAnim.animations[0],
        MOVE_FORWARD: this.resources.items.forwardAnim.animations[0],
        MOVE_LEFTWARD: this.resources.items.leftwardAnim.animations[0],
        MOVE_RIGHTWARD: this.resources.items.rightwardAnim.animations[0],
        MOVE_BACKWARD: this.resources.items.backwardAnim.animations[0],
        RUN_FORWARD: this.resources.items.forwardFastAnim.animations[0],
        RUN_LEFTWARD: this.resources.items.leftwardFastAnim.animations[0],
        RUN_RIGHTWARD: this.resources.items.rightwardFastAnim.animations[0],
        RUN_BACKWARD: this.resources.items.backwardFastAnim.animations[0],
        JUMP_UP: this.resources.items.jumpAnim.animations[0],
        LAND: this.resources.items.landAnim.animations[0],
        FALL: this.resources.items.fallAnim.animations[0],
      },
      this.camera.instance
    );
    console.log(this.characterController);
    
    this.characterController.minYBoundary = -10;
  }

  setupDebugHelpers() {
    if(this.experience.debug.active){
      this.debugFolder = this.experience.debug.ui.addFolder("characterController");
      this.debugFolder.add(this.characterController, "speed").min(0).max(100).step(0.001);
      this.helpers = new PhysicsControlsHelper(
        this.characterController,
        0xffffff
      );
      this.helpers.visible = false;
      this.experience.scene.add(this.helpers);
    }
  }

  update() {
    this.characterController &&
      this.characterController.update(this.experience.time.delta * 0.001);
    this.helpers && this.helpers.update();
  }
}
