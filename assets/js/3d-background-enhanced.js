// AlumNet 3D Background Module - ENHANCED VERSION
// Advanced Three.js scene with premium effects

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
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.floatingShapes = [];
  }

  init() {
    // Canvas
    this.canvas = document.getElementById('three-canvas');
    if (!this.canvas) return;

    // Scene with fog for depth
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x000000, 0.015);

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 8;

    // Renderer with enhanced settings
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Create enhanced particle galaxy
    this.createEnhancedParticleGalaxy();

    // Create animated globe
    this.createAnimatedGlobe();

    // Create floating geometric shapes
    this.createFloatingShapes();

    // Enhanced lighting
    this.setupEnhancedLighting();

    // Mouse interaction
    this.setupMouseInteraction();

    // Click interaction
    this.setupClickInteraction();

    // Window resize
    window.addEventListener('resize', () => this.onResize());

    // Start animation
    this.start();
  }

  createEnhancedParticleGalaxy() {
    const particleCount = 5000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount * 3);

    // Color palette with more vibrant colors
    const colorPalette = [
      { r: 0.4, g: 0.5, b: 0.92 }, // Blue
      { r: 0.46, g: 0.29, b: 0.64 }, // Purple
      { r: 0.94, g: 0.58, b: 0.98 }, // Pink
      { r: 0.31, g: 0.67, b: 1.0 }, // Cyan
      { r: 0.0, g: 0.95, b: 1.0 }  // Bright Cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Enhanced spiral galaxy with 5 arms
      const radius = Math.random() * 18;
      const spinAngle = radius * 0.8;
      const branchAngle = (i % 5) * (Math.PI * 2 / 5);
      
      // More organic randomness
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.8;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.8;
      
      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      positions[i3 + 1] = randomY;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;
      
      // Dynamic colors with depth-based brightness
      const colorIndex = Math.floor(Math.random() * colorPalette.length);
      const color = colorPalette[colorIndex];
      const brightness = 0.5 + Math.random() * 0.5;
      colors[i3] = color.r * brightness;
      colors[i3 + 1] = color.g * brightness;
      colors[i3 + 2] = color.b * brightness;
      
      // Varying sizes for depth
      sizes[i] = Math.random() * 5 + 0.5;
      
      // Particle velocities for floating animation
      velocities[i3] = (Math.random() - 0.5) * 0.001;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.001;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    particles.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      depthWrite: false
    });

    this.particleSystem = new THREE.Points(particles, particleMaterial);
    this.scene.add(this.particleSystem);
  }

  createAnimatedGlobe() {
    // Main globe with enhanced materials
    const globeGeometry = new THREE.IcosahedronGeometry(1.8, 5);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x667eea,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
      emissive: 0x667eea,
      emissiveIntensity: 0.3,
      shininess: 100
    });

    this.globe = new THREE.Mesh(globeGeometry, globeMaterial);
    this.globe.position.set(0, 0, 0);
    this.scene.add(this.globe);

    // Inner glow sphere
    const innerGlobe = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0x764ba2,
        transparent: true,
        opacity: 0.05,
        blending: THREE.AdditiveBlending
      })
    );
    this.globe.add(innerGlobe);

    // Outer ring
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xf093fb,
      transparent: true,
      opacity: 0.3
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 3;
    this.globe.add(ring);
  }

  createFloatingShapes() {
    const shapes = [
      { geometry: new THREE.OctahedronGeometry(0.3), position: [-8, 3, -5] },
      { geometry: new THREE.TetrahedronGeometry(0.4), position: [7, -2, -6] },
      { geometry: new THREE.DodecahedronGeometry(0.35), position: [-6, -4, -4] },
      { geometry: new THREE.IcosahedronGeometry(0.3), position: [8, 4, -7] },
      { geometry: new THREE.BoxGeometry(0.5, 0.5, 0.5), position: [-7, 1, -8] },
      { geometry: new THREE.TorusGeometry(0.3, 0.1, 16, 100), position: [6, -3, -5] }
    ];

    shapes.forEach((shapeData, index) => {
      const material = new THREE.MeshPhongMaterial({
        color: [0x667eea, 0x764ba2, 0xf093fb, 0x4facfe][index % 4],
        wireframe: true,
        transparent: true,
        opacity: 0.2,
        emissive: [0x667eea, 0x764ba2, 0xf093fb, 0x4facfe][index % 4],
        emissiveIntensity: 0.2
      });

      const mesh = new THREE.Mesh(shapeData.geometry, material);
      mesh.position.set(...shapeData.position);
      mesh.userData = {
        originalPosition: mesh.position.clone(),
        floatSpeed: 0.5 + Math.random() * 0.5,
        floatOffset: Math.random() * Math.PI * 2,
        rotateSpeed: 0.01 + Math.random() * 0.02
      };

      this.floatingShapes.push(mesh);
      this.scene.add(mesh);
    });
  }

  setupEnhancedLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x667eea, 0.4);
    this.scene.add(ambientLight);

    // Main directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    this.scene.add(directionalLight);

    // Colored point lights with pulsing animation
    const pointLight1 = new THREE.PointLight(0x667eea, 2, 50);
    pointLight1.position.set(-10, 5, -5);
    this.scene.add(pointLight1);
    this.pointLight1 = pointLight1;

    const pointLight2 = new THREE.PointLight(0xf093fb, 2, 50);
    pointLight2.position.set(10, -5, -5);
    this.scene.add(pointLight2);
    this.pointLight2 = pointLight2;

    const pointLight3 = new THREE.PointLight(0x764ba2, 1.5, 40);
    pointLight3.position.set(0, 8, -3);
    this.scene.add(pointLight3);
    this.pointLight3 = pointLight3;

    // Spotlight effect
    const spotLight = new THREE.SpotLight(0x4facfe, 1, 100, Math.PI / 6, 0.5);
    spotLight.position.set(0, 15, 10);
    spotLight.target.position.set(0, 0, 0);
    this.scene.add(spotLight);
    this.scene.add(spotLight.target);
    this.spotLight = spotLight;
  }

  setupMouseInteraction() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      
      this.mouse.x = this.mouseX;
      this.mouse.y = this.mouseY;
    });
  }

  setupClickInteraction() {
    this.canvas.addEventListener('click', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      
      // Create ripple effect on click
      this.createRippleEffect(this.mouse.x * 10, this.mouse.y * 10);
    });
  }

  createRippleEffect(x, y) {
    const rippleGeometry = new THREE.RingGeometry(0.1, 0.2, 32);
    const rippleMaterial = new THREE.MeshBasicMaterial({
      color: 0xf093fb,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const ripple = new THREE.Mesh(rippleGeometry, rippleMaterial);
    ripple.position.set(x, y, 0);
    this.scene.add(ripple);

    // Animate ripple
    const startTime = Date.now();
    const animateRipple = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / 1000;

      if (progress < 1) {
        ripple.scale.set(1 + progress * 5, 1 + progress * 5, 1);
        ripple.material.opacity = 0.8 * (1 - progress);
        requestAnimationFrame(animateRipple);
      } else {
        this.scene.remove(ripple);
        ripple.geometry.dispose();
        ripple.material.dispose();
      }
    };
    animateRipple();
  }

  animate() {
    if (!this.isRunning) return;

    const elapsedTime = this.clock.getElapsedTime();

    // Rotate particle galaxy
    if (this.particleSystem) {
      this.particleSystem.rotation.y = elapsedTime * 0.05;
      
      // Animate individual particles
      const positions = this.particleSystem.geometry.attributes.position.array;
      const velocities = this.particleSystem.geometry.attributes.velocity.array;
      
      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += velocities[i];
        positions[i + 1] += velocities[i + 1];
        positions[i + 2] += velocities[i + 2];
        
        // Bounce particles back
        if (Math.abs(positions[i]) > 20) velocities[i] *= -1;
        if (Math.abs(positions[i + 1]) > 10) velocities[i + 1] *= -1;
        if (Math.abs(positions[i + 2]) > 20) velocities[i + 2] *= -1;
      }
      this.particleSystem.geometry.attributes.position.needsUpdate = true;
    }

    // Rotate and pulse globe
    if (this.globe) {
      this.globe.rotation.y = elapsedTime * 0.2;
      this.globe.rotation.x = Math.sin(elapsedTime * 0.3) * 0.1;
      
      // Pulsing scale effect
      const scale = 1 + Math.sin(elapsedTime * 2) * 0.05;
      this.globe.scale.set(scale, scale, scale);
    }

    // Animate floating shapes
    this.floatingShapes.forEach((shape) => {
      const data = shape.userData;
      
      // Float up and down
      shape.position.y = data.originalPosition.y + 
        Math.sin(elapsedTime * data.floatSpeed + data.floatOffset) * 1.5;
      
      // Rotate
      shape.rotation.x += data.rotateSpeed;
      shape.rotation.y += data.rotateSpeed * 0.7;
      
      // Subtle horizontal sway
      shape.position.x = data.originalPosition.x + 
        Math.sin(elapsedTime * 0.3 + data.floatOffset) * 0.5;
    });

    // Pulse lights
    if (this.pointLight1) {
      this.pointLight1.intensity = 2 + Math.sin(elapsedTime * 2) * 0.5;
    }
    if (this.pointLight2) {
      this.pointLight2.intensity = 2 + Math.sin(elapsedTime * 2 + Math.PI) * 0.5;
    }
    if (this.pointLight3) {
      this.pointLight3.intensity = 1.5 + Math.sin(elapsedTime * 1.5 + Math.PI / 2) * 0.3;
    }

    // Spotlight sweep
    if (this.spotLight) {
      this.spotLight.position.x = Math.sin(elapsedTime * 0.5) * 10;
      this.spotLight.position.z = Math.cos(elapsedTime * 0.5) * 10 + 5;
    }

    // Camera parallax with smoother easing
    const targetX = this.mouseX * 3;
    const targetY = this.mouseY * 3;
    this.camera.position.x += (targetX - this.camera.position.x) * 0.02;
    this.camera.position.y += (targetY - this.camera.position.y) * 0.02;
    this.camera.lookAt(0, 0, 0);

    // Render
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(() => this.animate());
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.animate();
    }
  }

  stop() {
    this.isRunning = false;
  }
}

// Auto-initialize
window.addEventListener('load', () => {
  const alumnet3D = new AlumNet3D();
  alumnet3D.init();

  // Hide loading screen after initialization
  setTimeout(() => {
    const loading = document.getElementById('loading');
    if (loading) {
      loading.style.opacity = '0';
      setTimeout(() => {
        loading.style.display = 'none';
      }, 500);
    }
  }, 2000);
});
