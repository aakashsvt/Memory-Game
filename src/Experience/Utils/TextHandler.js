import { Text } from 'troika-three-text'
import * as THREE from 'three'

let instance = null

export default class TextHandler {
    constructor(scene, frustumWidth) {
        if (instance) {
            return instance
        }
        instance = this
        this.frustumWidth = frustumWidth
        this.scene = scene
        this.textObjects = []
        if (window.innerWidth > 700) {
            this.isMobile = false
        }
        else {
            this.isMobile = true
        }
    }

    /**
     * Create a new Troika Text and add it to the scene
     */
    createText(options = {}) {
        const {
            text = 'Default Text',
            fontSize = this.isMobile ? this.frustumWidth * 0.09 : 0.8,
            color = 0xffffff,
            maxWidth = this.frustumWidth * 0.9,
            position = new THREE.Vector3(0, 0, 0),
            anchorX = 'center',
            anchorY = 'middle',
            font = '/fonts/happy-monkey.ttf',
            outlineColor = '#6384b5',
            outlineWidth = 0.04
        } = options

        const troikaText = new Text()
        troikaText.text = text
        troikaText.fontSize = fontSize
        troikaText.color = color
        troikaText.maxWidth = maxWidth
        troikaText.position.copy(position)
        troikaText.anchorX = anchorX
        troikaText.anchorY = anchorY
        troikaText.font = font

        // outline setup
        troikaText.outlineColor = outlineColor
        troikaText.outlineWidth = outlineWidth

        this.scene.add(troikaText)
        troikaText.sync()

        // store defaults so updates keep them
        troikaText._defaults = { font, color, outlineColor, outlineWidth }

        this.textObjects.push(troikaText)
        return troikaText
    }

    /**
     * Update an existing Troika Text but keep original font/outline/color unless overridden
     */
    updateText(troikaText, newText, options = {}) {
        if (!troikaText) return

        const { font, color, outlineColor, outlineWidth } = {
            ...troikaText._defaults,
            ...options
        }

        troikaText.text = newText
        troikaText.font = font
        troikaText.color = color
        troikaText.outlineColor = outlineColor
        troikaText.outlineWidth = outlineWidth

        troikaText.sync()
    }
}
