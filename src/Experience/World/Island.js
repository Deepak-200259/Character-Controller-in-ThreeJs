import * as THREE from "three";
import Experience from "../Experience.js";

export default class Island {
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
    this.resource = this.resources.items.islandModel;

    this.setModel();
    this.setAnimation();
  }

  setModel() {
    this.model = this.resource.scene;
    this.scene.add(this.model);

    let signs,
      controls,
      spainFlag,
      britishFlag,
      frenchFlag,
      portalPlate,
      halloweenPlate,
      seaPlate,
      magicLetters;
    this.model.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.name === "island_11") {
          magicLetters = child;
        }
        if (child.name === "island_12") {
          seaPlate = child;
        }
        if (child.name === "island_13") {
          halloweenPlate = child;
        }
        if (child.name === "island_14") {
          portalPlate = child;
        }
        if (child.name === "island_15") {
          signs = child;
        }
        if (child.name === "island_16") {
          controls = child;
        }
        if (child.name === "island_17") {
          britishFlag = child;
        }
        if (child.name === "island_18") {
          frenchFlag = child;
        }
        if (child.name === "island_19") {
          spainFlag = child;
        }
      }
    });

    portalPlate?.removeFromParent();
    halloweenPlate?.removeFromParent();
    seaPlate?.removeFromParent();
    magicLetters?.removeFromParent();
    signs?.removeFromParent();
    controls?.removeFromParent();
    frenchFlag?.removeFromParent();
    britishFlag?.removeFromParent();
    spainFlag?.removeFromParent();
  }

  setAnimation() {
    this.animation = {};

    // Create the mixer
    this.animation.mixer = new THREE.AnimationMixer(this.model);

    // Actions
    this.animation.actions = {};

    // Assuming you have two animations: "anvil" and "details"
    const animations = this.resource.animations;
    
    // Find clips by name (preferred for clarity)
    this.animation.actions.anvil = this.animation.mixer.clipAction(
      animations.find((clip) => clip.name === "anvilAnimation")
    );
    this.animation.actions.details = this.animation.mixer.clipAction(
      animations.find((clip) => clip.name === "details")
    );

    // Play both animations simultaneously
    this.animation.actions.anvil.play();
    this.animation.actions.details.play();

    // Optional: Store active actions if needed
    this.animation.activeActions = [
      this.animation.actions.anvil,
      this.animation.actions.details,
    ];

    // Debug tools (optional)
    if (this.debug.active) {
      const debugObject = {
        playAnvil: () => this.animation.actions.anvil.play(),
        stopAnvil: () => this.animation.actions.anvil.stop(),
        playDetails: () => this.animation.actions.details.play(),
        stopDetails: () => this.animation.actions.details.stop(),
      };

      this.debugFolder.add(debugObject, "playAnvil");
      this.debugFolder.add(debugObject, "stopAnvil");
      this.debugFolder.add(debugObject, "playDetails");
      this.debugFolder.add(debugObject, "stopDetails");
    }
  }

  update() {
    this.animation.mixer.update(this.time.delta * 0.001);
  }
}
