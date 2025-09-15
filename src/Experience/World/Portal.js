import Experience from "../Experience.js";
import * as THREE from "three";
import { vertex } from "../Shaders/Portal/vertex.js";
import { fragment } from "../Shaders/Portal/fragment.js";

export default class Portal {
  constructor() {
    this.experience = new Experience();
    if (this.experience.debug.active) {
      this.portalFolder = this.experience.debug.ui.addFolder("Portal");
    }
    this.createPortal();
  }
  createPortal() {
    this.portal = {};
    this.portal.geometry = new THREE.CircleGeometry(2.5);
    this.portal.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorStart: { value: new THREE.Color("#ffebee") },
        uColorEnd: { value: new THREE.Color("#b71c1c") },
      },
      vertexShader: vertex,
      fragmentShader: fragment,
    });

    this.portal.mesh = new THREE.Mesh(
      this.portal.geometry,
      this.portal.material
    );
    this.portal.mesh.position.set(-32.8, 10.45, -50.7);
    this.experience.scene.add(this.portal.mesh);
    if (this.experience.debug.active) {
         this.portalFolder.add(this.portal.mesh.position, 'x').min(-100).max(100).step(0.001);
         this.portalFolder.add(this.portal.mesh.position, 'y').min(-100).max(100).step(0.001);
         this.portalFolder.add(this.portal.mesh.position, 'z').min(-100).max(100).step(0.001);
    }
  }

  update() {
    if (this.portal && this.portal.material)
      this.portal.material.uniforms.uTime.value +=
        this.experience.time.delta * 0.002;
  }
}
