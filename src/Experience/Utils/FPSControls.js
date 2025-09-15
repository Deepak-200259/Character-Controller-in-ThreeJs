import * as THREE from "three";

export default class FirstPersonControls {
  constructor(camera, cameraRig, domElement) {
    this.camera = camera;
    this.cameraRig = cameraRig;
    this.domElement = domElement || document.body;

    this.enabled = false;

    this.movementSpeed = 5.0;
    this.lookSpeed = 0.002;
    this.pitchLimit = Math.PI / 2 - 0.1;

    this.velocity = new THREE.Vector3();
    this.direction = new THREE.Vector3();
    this.keys = {};

    this.pitch = 0;
    this.yaw = 0;

    // Head bob
    this.headBobTimer = 0;
    this.headBobAmount = 0.05; // Try 0.05 first
    this.headBobFrequency = 10;
    this.originalCameraY = this.camera.position.y; // Local to rig

    this.init();
  }

  init() {
    this.domElement.requestPointerLock =
      this.domElement.requestPointerLock || this.domElement.requestPointerLock;

    document.exitPointerLock =
      document.exitPointerLock || document.exitPointerLock;

    this.domElement.addEventListener("click", () => {
      this.domElement.requestPointerLock();
    });

    document.addEventListener("pointerlockchange", () => {
      this.enabled = document.pointerLockElement === this.domElement;
    });

    document.addEventListener("mousemove", this.onMouseMove, false);
    document.addEventListener("keydown", this.onKeyDown, false);
    document.addEventListener("keyup", this.onKeyUp, false);
  }

  dispose() {
    document.removeEventListener("mousemove", this.onMouseMove);
    document.removeEventListener("keydown", this.onKeyDown);
    document.removeEventListener("keyup", this.onKeyUp);
  }

  onMouseMove = (event) => {
    if (!this.enabled) return;

    this.yaw -= event.movementX * this.lookSpeed;
    this.pitch -= event.movementY * this.lookSpeed;

    this.pitch = Math.max(
      -this.pitchLimit,
      Math.min(this.pitchLimit, this.pitch)
    );

    this.camera.rotation.set(this.pitch, this.yaw, 0, "YXZ");
  };

  onKeyDown = (event) => {
    this.keys[event.code] = true;
  };

  onKeyUp = (event) => {
    this.keys[event.code] = false;
  };

  update(delta) {
    if (!this.enabled) return;

    this.direction.set(0, 0, 0);

    if (this.keys["KeyW"]) this.direction.z -= 1;
    if (this.keys["KeyS"]) this.direction.z += 1;
    if (this.keys["KeyA"]) this.direction.x -= 1;
    if (this.keys["KeyD"]) this.direction.x += 1;

    const isMoving = this.direction.lengthSq() > 0;

    if (isMoving) {
      this.direction.normalize();

      const yawQuat = new THREE.Quaternion();
      yawQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw);
      const moveDir = this.direction.clone().applyQuaternion(yawQuat);
      const movement = moveDir.multiplyScalar(this.movementSpeed * delta);
      this.cameraRig.position.add(movement);

      // Head bobbing: apply to camera's local y position
      this.headBobTimer += delta * this.headBobFrequency;
      const bobOffset = Math.sin(this.headBobTimer) * this.headBobAmount;
      this.camera.position.y = this.originalCameraY + bobOffset;
    } else {
      this.headBobTimer = 0;
      // Smooth return to original Y
      this.camera.position.y +=
        (this.originalCameraY - this.camera.position.y) * 0.1;
    }
    console.log(this.camera.position);
    
    // Set camera rotation from yaw/pitch
    this.camera.rotation.set(this.pitch, this.yaw, 0, "YXZ");
  }
}
