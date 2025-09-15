import * as THREE from "three";

class InputController {
  constructor() {
    this.initialize();
  }
  initialize() {
    this.current_ = {
      leftButton: false,
      rightButton: false,
      mouseX: 0,
      mouseY: 0,
    };
    this.previous_ = null;
    this.keys_ = {};
    this.previousKeys_ = {};

    document.addEventListener("mousedown", (e) => this.onMouseDown_(e), false);
    document.addEventListener("mouseup", (e) => this.onMouseUp_(e), false);
    document.addEventListener("mousemove", (e) => this.onMouseMove_(e), false);
    document.addEventListener("keydown", (e) => this.onKeyDown_(e), false);
    document.addEventListener("keyup", (e) => this.onKeyUp_(e), false);
  }

  onMouseDown_(e) {
    switch (e.button) {
      case 0: {
        this.current_.leftButton = true;
      }
      case 2: {
        this.current_.rightButton = true;
      }
    }
  }
  onMouseUp_(e) {
    switch (e.button) {
      case 0: {
        this.current_.leftButton = false;
      }
      case 2: {
        this.current_.rightButton = false;
      }
    }
  }
  onMouseMove_(e) {
    this.current_.mouseX = e.pageX - window.innerWidth / 2;
    this.current_.mouseY = e.pageY - window.innerHeight / 2;
    if (this.previous_ == null) {
      this.previous_ = { ...this.current_ };
    }
    this.current_.mouseXDelta = this.current_.mouseX - this.previous_.mouseX;
    this.current_.mouseYDelta = this.current_.mouseY - this.previous_.mouseY;
  }

  onKeyDown_(e) {
    this.keys_[e.keyCode] = true;
  }
  onKeyUp_(e) {
    this.keys_[e.keyCode] = false;
  }

  key(code) {
    return !!this.keys_[code];
  }

  update() {
    this.previous_ = { ...this.current_ };
  }
}

const KEYS = {
  w: 87,
  a: 65,
  s: 83,
  d: 68,
};

export default class FirstPersonCamera {
  constructor(camera) {
    this.camera_ = camera;
    this.input_ = new InputController();
    this.rotation_ = new THREE.Quaternion();
    this.translation_ = new THREE.Vector3();
    this.phi_ = 0;
    this.theta_ = 0;
  }

  updateRotation_(timeElapsed) {
    const xh = this.input_.current_.mouseXDelta / window.innerWidth;
    const yh = this.input_.current_.mouseYDelta / window.innerHeight;
    this.phi_ += -xh * 5;
    const clamp = (value, min, max) => {
      return Math.max(min, Math.min(max, value));
    };
    this.theta_ = clamp(this.theta_ + -yh * 5, -Math.PI / 3, Math.PI / 3);
    const qx = new THREE.Quaternion();
    qx.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.phi_);
    const qz = new THREE.Quaternion();
    qz.setFromAxisAngle(new THREE.Vector3(1, 0, 0), this.theta_);

    const q = new THREE.Quaternion();
    q.multiply(qx);
    q.multiply(qz);

    this.rotation_.copy(q);
  }

  updateCamera_(timeElapsed) {
    this.camera_.quaternion.copy(this.rotation_);
    this.camera_.position.add(this.translation_);
  }

  updateTranslation_(timeElapsed) {
    const forwardVelocity =
      (this.input_.key(KEYS.w) ? 1 : 0) + (this.input_.key(KEYS.s) ? -1 : 0);
    const strafeVelocity =
      (this.input_.key(KEYS.a) ? 1 : 0) + (this.input_.key(KEYS.d) ? -1 : 0);

    const qx = new THREE.Quaternion();
    qx.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.phi_);

    const forward = new THREE.Vector3(0, 0, -1);
    forward.applyQuaternion(qx);
    forward.multiplyScalar(forwardVelocity * timeElapsed * 10);

    const left = new THREE.Vector3(-1, 0, 0);
    left.applyQuaternion(qx);
    left.multiplyScalar(strafeVelocity * timeElapsed * 10);

    this.translation_.add(forward);
    this.translation_.add(left);
  }

  update(timeElapsed) {
    this.updateRotation_(timeElapsed);
    this.updateCamera_(timeElapsed);
    this.updateTranslation_(timeElapsed);
    this.input_.update(timeElapsed);
  }
}
