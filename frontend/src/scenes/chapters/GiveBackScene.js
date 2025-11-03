import * as THREE from 'three'

export class GiveBackScene {
  constructor (rootScene) {
    this.root = rootScene
    this.group = new THREE.Group()
    this.root.add(this.group)
    this._particles = []
    this._init()
  }

  _init () {
    // central cause - glowing cone
    const coneGeo = new THREE.ConeGeometry(0.8, 1.6, 16)
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff006e, emissive: 0xff6f91, emissiveIntensity: 0.6 })
    this.cause = new THREE.Mesh(coneGeo, coneMat)
    this.cause.position.set(0, 0, -6)
    this.group.add(this.cause)

    // particles
    const partGeo = new THREE.SphereGeometry(0.06, 6, 6)
    for (let i = 0; i < 30; i++) {
      const m = new THREE.MeshStandardMaterial({ color: 0xffd166 })
      const p = new THREE.Mesh(partGeo, m)
      p.userData.start = new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, 2 + Math.random() * 2)
      p.position.copy(p.userData.start)
      p.userData.t = Math.random()
      this.group.add(p)
      this._particles.push(p)
    }
  }

  enter () { this.group.visible = true }
  exit () { this.group.visible = false }

  update (dt) {
    // move particles toward cause
    this._particles.forEach(p => {
      p.userData.t += dt * 0.6
      if (p.userData.t > 1) {
        p.userData.t = 0
        p.position.copy(p.userData.start)
      }
      const target = this.cause.position
      p.position.lerp(target, 0.01 + dt * 0.1)
    })
  }
}
