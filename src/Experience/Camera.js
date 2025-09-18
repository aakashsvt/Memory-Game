import * as THREE from 'three'
import Experience from './Experience.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default class Camera {
    constructor() {
        this.experience = new Experience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas

        this.setInstance()
        // this.setControls()
    }

    setInstance() {
        const aspect = this.sizes.width / this.sizes.height;
        this.frustumHeight = 10;
        this.frustumWidth = this.frustumHeight * aspect;

        this.instance = new THREE.OrthographicCamera(
            -this.frustumWidth / 2,
            this.frustumWidth / 2,
            this.frustumHeight / 2,
            -this.frustumHeight / 2,
            0.1,
            100
        )

        this.instance.position.set(0, 0, 10)
        this.instance.layers.enable(1)
        this.scene.add(this.instance)
    }

    setControls() {
        this.controls = new OrbitControls(this.instance, this.canvas)
        this.controls.enableDamping = true
    }

    resize() {
        const aspect = this.sizes.width / this.sizes.height

        // keep constant height, recompute width
        this.frustumHeight = 10
        this.frustumWidth = this.frustumHeight * aspect

        this.instance.left = -this.frustumWidth / 2
        this.instance.right = this.frustumWidth / 2
        this.instance.top = this.frustumHeight / 2
        this.instance.bottom = -this.frustumHeight / 2

        this.instance.updateProjectionMatrix()
    }


    update() {
        // this.controls.update()
    }
}