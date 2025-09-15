import { Water } from "three/addons/objects/Water.js";
import Experience from "../Experience.js";
import * as THREE from "three";
export default class WaterShader {
  constructor() {
    this.experience = new Experience();
    const waterGeometry = new THREE.CircleGeometry(1.3);
    const waterNormals = this.experience.resources.items.waterNormals;
    waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping;
    this.water = new Water(waterGeometry, {
      textureWidth: 128,
      textureHeight: 128,
      waterNormals: waterNormals,
      sunDirection: new THREE.Vector3(),
      sunColor: 0xffffff,
      waterColor: 0x001e0f,
      distortionScale: 3,
      fog: this.experience.scene.fog !== undefined,
    });
    this.water.material.uniforms["size"].value = 1;
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(15.5, -1.75, 11.25);

    this.experience.scene.add(this.water);

    if (this.experience.debug.active) {
      const waterUniforms = this.water.material.uniforms;
      const folderWater = this.experience.debug.ui.addFolder("Water");
      folderWater
        .add(waterUniforms.distortionScale, "value", 0, 8, 0.1)
        .name("distortionScale");
      folderWater.add(waterUniforms.size, "value", 0.1, 10, 0.1).name("size");
      //   folderWater.add(this.water.position)
      folderWater.open();
    }
  }

  update() {
    this.water.material.uniforms["time"].value += 1.0 / 60.0;
  }
}
