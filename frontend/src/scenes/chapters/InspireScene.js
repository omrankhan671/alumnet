import * as THREE from 'three'

export class InspireScene {
  constructor (rootScene) {
    this.root = rootScene
    this.group = new THREE.Group()
    this.root.add(this.group)
    this._items = []
    this._init()
  }

  _init () {
    // simple timeline of cards as boxes
    const boxGeo = new THREE.BoxGeometry(0.8, 0.5, 0.1)
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff })
      const box = new THREE.Mesh(boxGeo, mat)
      box.position.set((i - 2.5) * 1.4, (i % 2) * 0.6 - 0.2, -3 - i * 0.6)
      this.group.add(box)
      this._items.push(box)
    }
  }

  enter () { this.group.visible = true }
  exit () { this.group.visible = false }

  update (dt) {
    // gentle floating
    const t = performance.now() * 0.001
    this._items.forEach((it, i) => {
      it.position.y = Math.sin(t + i) * 0.12 + ((i % 2) * 0.4 - 0.2)
    })
  }
}
