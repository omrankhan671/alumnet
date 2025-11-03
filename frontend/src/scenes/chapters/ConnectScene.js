import * as THREE from 'three'

export class ConnectScene {
  constructor (rootScene) {
    this.root = rootScene
    this.group = new THREE.Group()
    this.root.add(this.group)
    this._avatars = []
    this._angle = 0
    this._init()
  }

  _init () {
    // globe
    const geom = new THREE.SphereGeometry(1.4, 24, 24)
    const mat = new THREE.MeshStandardMaterial({ color: 0x0d6efd, metalness: 0.2, roughness: 0.6 })
    this.globe = new THREE.Mesh(geom, mat)
    this.group.add(this.globe)

    // create low-poly avatar spheres orbiting
    const avatarGeo = new THREE.SphereGeometry(0.12, 8, 8)
    const palette = [0xffb703, 0xfb8500, 0xff006e, 0x06d6a0, 0x118ab2]
    for (let i = 0; i < 8; i++) {
      const m = new THREE.MeshStandardMaterial({ color: palette[i % palette.length] })
      const s = new THREE.Mesh(avatarGeo, m)
      const angle = (i / 8) * Math.PI * 2
      s.userData.radius = 2.2
      s.userData.angle = angle
      s.position.set(Math.cos(angle) * 2.2, Math.sin(angle) * 0.5, Math.sin(angle) * 2.2)
      this.group.add(s)
      this._avatars.push(s)
    }
  }

  enter () {
    // subtle scaling when active
    this.group.visible = true
  }

  exit () {
    this.group.visible = false
  }

  update (dt) {
    // rotate globe and orbit avatars
    this.globe.rotation.y += dt * 0.2
    this._angle += dt * 0.6
    this._avatars.forEach((a, i) => {
      const r = a.userData.radius
      const base = a.userData.angle
      const ang = base + this._angle + i * 0.05
      a.position.set(Math.cos(ang) * r, Math.sin(ang * 0.5) * 0.6, Math.sin(ang) * r)
      a.rotation.y += dt * 1.2
    })
  }
}
