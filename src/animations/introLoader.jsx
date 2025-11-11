// animations/MaskReveal.js
import * as THREE from 'three';

export default class introLoader {
  constructor({ canvas, bgPath, maskPath, delay = 1000, onComplete = null }) {
    this.canvas = canvas;
    this.bgPath = bgPath;
    this.maskPath = maskPath;
    this.delay = delay;
    this.onComplete = onComplete; // ✅ store callback

    // Setup renderer
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    // Scene + Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    this.camera.position.z = 1;

    // Load textures
    this.loader = new THREE.TextureLoader();
    this.bgTexture = this.loader.load(this.bgPath);
    this.maskTexture = this.loader.load(this.maskPath);

    // Shader material
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uBg: { value: this.bgTexture },
        uMask: { value: this.maskTexture },
        uMaskScale: { value: 0.55 },
        uMaskCenter: { value: new THREE.Vector2(0.5, 0.5) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        uniform sampler2D uBg;
        uniform sampler2D uMask;
        uniform float uMaskScale;
        uniform vec2 uMaskCenter;
        varying vec2 vUv;

        vec2 scaleUV(vec2 uv, vec2 center, float scale) {
          return (uv - center) / scale + center;
        }

        void main() {
          vec4 bg = texture2D(uBg, vUv);
          vec2 maskUV = scaleUV(vUv, uMaskCenter, uMaskScale);
          float maskVal = texture2D(uMask, maskUV).r;
          gl_FragColor = vec4(bg.rgb, maskVal);
        }
      `,
    });

    // Mesh
    const geometry = new THREE.PlaneGeometry(2, 2);
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.scene.add(this.mesh);

    // Animation properties
    this.duration = 2000;
    this.minScale = 0.55;
    this.maxScale = 50;
    this.startTime = null;
    this.holdTime = null;

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  play() {
    requestAnimationFrame((t) => this.animate(t));
  }

  animate(currentTime) {
    if (!this.startTime) {
      this.startTime = currentTime;
      this.holdTime = this.startTime + this.delay;
    }

    const elapsed = Math.max(currentTime - this.holdTime, 0);
    const progress = Math.min(elapsed / this.duration, 1);

    // smooth easing
    const eased =
      progress < 0.5
        ? 2.0 * progress * progress
        : -1.0 + (4.0 - 2.0 * progress) * progress;

    const scale = this.minScale + eased * (this.maxScale - this.minScale);
    this.material.uniforms.uMaskScale.value = scale;

    this.renderer.render(this.scene, this.camera);

    // keep rendering until fully expanded
    if (progress < 1) {
      requestAnimationFrame((t) => this.animate(t));
    } else if (typeof this.onComplete === 'function') {
      // ✅ trigger callback once
      this.onComplete();
    }
  }
}


// import React from 'react'

// import wMask from "../../assets/images/w_mask.svg"
// import bgImage from "../../assets/images/bg.svg"

// const IntroLoader = () => {
//   return (
//     <div className="intro">
//       <img src={bgImage} alt="Background" className="intro-bg" />
//       <img src={wMask} alt="" />
//     </div>

//   )
// }

// export default IntroLoader
