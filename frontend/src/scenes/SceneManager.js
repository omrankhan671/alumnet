import * as THREE from 'three'

import { ConnectScene } from './chapters/ConnectScene.js'
import { InspireScene } from './chapters/InspireScene.js'
import { GiveBackScene } from './chapters/GiveBackScene.js'

export class SceneManager {
  constructor (container) {
    this.container = container
    this.scene = new THREE.Scene()
    this.renderer = null
    this.camera = null
    this.clock = new THREE.Clock()
    this.currentChapter = 0
    this.chapters = []
    this.user = null
    this._running = false
  }

  async init () {
    const w = this.container.clientWidth || window.innerWidth
    const h = this.container.clientHeight || window.innerHeight

    this.camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000)
    this.camera.position.set(0, 1.5, 6)

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(w, h)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.container.appendChild(this.renderer.domElement)

    // Ambient
    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0)
    this.scene.add(hemi)

    // lazy create chapter scenes
    this.chapters = [
      new ConnectScene(this.scene),
      new InspireScene(this.scene),
      new GiveBackScene(this.scene)
    ]

    // resize handler
    window.addEventListener('resize', this._onResize.bind(this))
  }

  setUser (user) {
    this.user = user
    // Example: notify chapters
    this.chapters.forEach(c => c.onUser && c.onUser(user))
  }

  setChapter (index) {
    this.currentChapter = Math.max(0, Math.min(index, this.chapters.length - 1))
    // notify chapters
    this.chapters.forEach((c, i) => {
      if (i === this.currentChapter && c.enter) c.enter()
      if (i !== this.currentChapter && c.exit) c.exit()
    })
  }

  flyToChapter (index) {
    // simple camera tween using GSAP if available (best-effort)
    import('gsap').then(({ gsap }) => {
      const z = 6 - index * 2.5
      gsap.to(this.camera.position, { x: 0, y: 1.5, z, duration: 1.8, ease: 'power2.inOut' })
      this.setChapter(index)
    }).catch(() => { this.setChapter(index) })
  }

  start () {
    if (this._running) return
    this._running = true
    const loop = () => {
      if (!this._running) return
      const dt = this.clock.getDelta()
      this.chapters.forEach(c => c.update && c.update(dt))
      this.renderer.render(this.scene, this.camera)
      requestAnimationFrame(loop)
    }
    loop()
  }

  stop () {
    this._running = false
  }

  _onResize () {
    const w = this.container.clientWidth || window.innerWidth
    const h = this.container.clientHeight || window.innerHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
  }
}
