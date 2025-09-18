import * as THREE from 'three'
import Experience from '../Experience.js'

export default class RaycastManager {
    constructor() {
        this.experience = new Experience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas
        this.camera = this.experience.camera.instance
        this.renderer = this.experience.renderer.instance
        this.time = this.experience.time
        this.debug = this.experience.debug
        this.isEnabled = false
        this.intializeRaycaster()
        this.setupEventListners()
    }

    intializeRaycaster() {
        this.raycaster = new THREE.Raycaster()
        this.pointer = new THREE.Vector2()
        this.raycaster.layers.set(1)
    }

    setupEventListners() {
        window.addEventListener('pointerdown', (e) => {
            this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.pointer.y = - (e.clientY / window.innerHeight) * 2 + 1;
            this.handleRaycast()
        })
    }

    enableRaycast() {
        this.isEnabled = true
    }
    
    disableRaycast() {
        this.isEnabled = false
    }

    handleRaycast() {
        if(!this.isEnabled) return
        this.raycaster.setFromCamera(this.pointer, this.camera)
        const intersects = this.raycaster.intersectObjects(this.scene.children);
        if (intersects[0]) {
            const card = intersects[0].object.userData.cardInstance
            if (this.onCardClick) this.onCardClick(card)
        }
    }
}