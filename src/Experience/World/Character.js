import * as THREE from "three";
import Experience from "../Experience.js";

export default class Character {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    this.time = this.experience.time;
    this.debug = this.experience.debug;

    // Debug
    if (this.debug.active) {
      this.debugFolder = this.debug.ui.addFolder("island");
    }

    // Resource
    this.resource = this.resources.items.character;

    this.setModel();
    console.log(this.resources.items.idleAnim.animations[0]);

    this.animationsMap = {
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
    };
    // this.setAnimation();
  }

  setModel() {
    this.model = this.resource.scene;
    // this.model.scale.set(10, 10, 10);
    this.model.position.set( 0, 0, 0 );
    this.scene.add(this.model);

    this.model.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  setAnimation() {
    this.animation = {};

    // Mixer
    this.animation.mixer = new THREE.AnimationMixer(this.model);

    // Actions
    this.animation.actions = {};

    this.animation.actions.idle = this.animation.mixer.clipAction(
      this.resources.items.idleAnim
    );
    this.animation.actions.forwardAnim = this.animation.mixer.clipAction(
      this.resources.items.forwardAnim
    );
    this.animation.actions.running = this.animation.mixer.clipAction(
      this.resources.items.runningAnim
    );

    this.animation.actions.current = this.animation.actions.idle;
    this.animation.actions.current.play();

    // Play the action
    this.animation.play = (name) => {
      const newAction = this.animation.actions[name];
      const oldAction = this.animation.actions.current;

      newAction.reset();
      newAction.play();
      newAction.crossFadeFrom(oldAction, 1);

      this.animation.actions.current = newAction;
    };

    // Debug
    if (this.debug.active) {
      const debugObject = {
        playIdle: () => {
          this.animation.play("idle");
        },
        playWalking: () => {
          this.animation.play("walking");
        },
        playRunning: () => {
          this.animation.play("running");
        },
      };
      this.debugFolder.add(debugObject, "playIdle");
      this.debugFolder.add(debugObject, "playWalking");
      this.debugFolder.add(debugObject, "playRunning");
    }
  }

  update() {
    // this.animation.mixer.update(this.time.delta * 0.001);
  }
}
