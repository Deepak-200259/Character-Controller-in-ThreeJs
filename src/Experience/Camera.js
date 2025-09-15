import * as THREE from "three";
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import Experience from "./Experience.js";

export default class Camera {
  constructor() {
    this.experience = new Experience();
    this.sizes = this.experience.sizes;
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;

    this.setInstance();
    // this.setControls();
  }

  setInstance() {
    this.instance = new THREE.PerspectiveCamera(
      70,
      this.sizes.width / this.sizes.height,
      1,
      100000
    );
    this.instance.rotation.order = 'YXZ';
    this.instance.position.set(100, 100, 0); // <-- Set relative to rig
  }

  setControls() {
    // this.fpsCamera = new FirstPersonControls(this.instance, this.cameraRig, this.canvas);
    // this.controls = new FirstPersonControls(this.instance, this.canvas);
    // this.controls.movementSpeed = 10;
    this.controls = new OrbitControls(this.instance, this.canvas);
    this.controls.enableDamping = true;
  }

  resize() {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  update() {
    // this.fpsCamera.update(this.experience.time.delta);
    // this.controls.update();
  }
}
