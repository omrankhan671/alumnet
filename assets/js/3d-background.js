// AlumNet 3D Background Module
// Shared Three.js scene for all pages

class AlumNet3D {
  constructor() {
    this.canvas = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particleSystem = null;
    this.globe = null;
    this.clock = new THREE.Clock();
    this.mouseX = 0;
    this.mouseY = 0;
    this.isRunning = false;
  }

  init() {
    // Canvas
    this.canvas = document.getElementById('three-canvas');
    if (!this.canvas) return;

    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 5;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particle galaxy
    this.createParticleGalaxy();

    // Create globe
    this.createGlobe();

    // Lighting
    this.setupLighting();

    // Mouse interaction
    this.setupMouseInteraction();

    // Window resize
    window.addEventListener('resize', () => this.onResize());

    // Start animation
    this.start();
  }

  createParticleGalaxy() {
    const particleCount = 3000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = Math.random() * 15;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 3;
      
      positions[i] = Math.cos(angle) * radius;
      positions[i + 1] = height;
      positions[i + 2] = Math.sin(angle) * radius;

      const colorMix = Math.random();
      colors[i] = 0.4 + colorMix * 0.5;
      colors[i + 1] = 0.3 + colorMix * 0.3;
      colors[i + 2] = 0.8 + colorMix * 0.2;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    this.particleSystem = new THREE.Points(particles, particleMaterial);
    this.scene.add(this.particleSystem);
  }

  createGlobe() {
    const globeGeometry = new THREE.IcosahedronGeometry(1.5, 4);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x667eea,
      emissive: 0x764ba2,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });
    this.globe = new THREE.Mesh(globeGeometry, globeMaterial);
    this.scene.add(this.globe);
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);

    this.pointLight1 = new THREE.PointLight(0x667eea, 2);
    this.pointLight1.position.set(5, 5, 5);
    this.scene.add(this.pointLight1);

    this.pointLight2 = new THREE.PointLight(0xf093fb, 2);
    this.pointLight2.position.set(-5, -5, 5);
    this.scene.add(this.pointLight2);
  }

  setupMouseInteraction() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
  }

  animate() {
    if (!this.isRunning) return;

    requestAnimationFrame(() => this.animate());
    const elapsedTime = this.clock.getElapsedTime();

    // Rotate particle galaxy
    if (this.particleSystem) {
      this.particleSystem.rotation.y = elapsedTime * 0.05;
      this.particleSystem.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;
    }

    // Rotate globe
    if (this.globe) {
      this.globe.rotation.y = elapsedTime * 0.2;
      this.globe.rotation.x = Math.sin(elapsedTime * 0.3) * 0.1;
    }

    // Mouse parallax
    if (this.camera) {
      this.camera.position.x += (this.mouseX * 0.5 - this.camera.position.x) * 0.05;
      this.camera.position.y += (this.mouseY * 0.5 - this.camera.position.y) * 0.05;
      this.camera.lookAt(this.scene.position);
    }

    // Pulse lights
    if (this.pointLight1 && this.pointLight2) {
      this.pointLight1.intensity = 2 + Math.sin(elapsedTime * 2) * 0.5;
      this.pointLight2.intensity = 2 + Math.cos(elapsedTime * 2) * 0.5;
    }

    this.renderer.render(this.scene, this.camera);
  }

  start() {
    this.isRunning = true;
    this.animate();
  }

  stop() {
    this.isRunning = false;
  }

  onResize() {
    if (!this.camera || !this.renderer) return;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}

// Auto-initialize on load
window.addEventListener('load', () => {
  const loading = document.getElementById('loading');
  
  setTimeout(() => {
    if (loading) {
      loading.style.opacity = '0';
      setTimeout(() => {
        loading.style.display = 'none';
        // Start 3D background
        const alumnet3d = new AlumNet3D();
        alumnet3d.init();
      }, 500);
    }
  }, 800);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar-3d');
  if (navbar) {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});
