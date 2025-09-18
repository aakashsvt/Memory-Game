import * as THREE from 'three'
import Experience from '../Experience.js'
import gsap from 'gsap'

export default class Card {
    constructor(position, cardId, cardSize) {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.position = position
        this.cardId = cardId
        this.isMatched = false
        this.meshSizeToKeep = cardSize

        this.setCardTexture()
        this.setCardMaterial()
        this.setCardSprite()
        this.setCardPosition()
        this.setInstance()
    }

    setInstance() {
        this.cardSprite.userData.cardInstance = this
    }

    setCardTexture() {
        this.cardTexture = this.resources.items.cellBlockTexture
        this.cardTexture.colorSpace = THREE.SRGBColorSpace
    }

    setItemTexture(textureName) {
        this.itemTexture = this.resources.items[textureName]
        this.itemTexture.colorSpace = THREE.SRGBColorSpace
    }

    setCardMaterial() {
        this.material = new THREE.SpriteMaterial({
            map: this.cardTexture,
            transparent: true
        });
    }

    setItemMaterial() {
        this.itemMaterial = new THREE.SpriteMaterial({
            map: this.itemTexture,
            transparent: true
        });
    }

    setCardSprite() {
        this.cardSprite = new THREE.Sprite(this.material)
        this.cardSprite.layers.set(1)
    }

    setItemSprite() {
        this.itemSprite = new THREE.Sprite(this.itemMaterial)
        this.itemSprite.layers.set(1)
    }

    setCardPosition() {
        this.cardSprite.position.set(this.position.x, this.position.y, this.position.z)
    }

    setItemPosition() {
        this.itemSprite.position.copy(this.cardSprite.position)
        this.itemSprite.position.z = -3
        this.itemSprite.scale.set(0, this.meshSizeToKeep * 0.9, this.meshSizeToKeep * 0.9)
        this.itemSprite.visible = false
        this.scene.add(this.itemSprite)
    }

    setItemId(id) {
        this.itemId = id
    }

    setItem() {
        this.setItemSprite()
        this.setItemPosition()
    }

    openCard(duration = 0.3, soundId = 'cardFlip') {
        gsap.timeline()
            .to(this.cardSprite.scale, {
                x: 0,
                duration: duration / 2,
                onStart: () => {
                    this.experience.audioManager.playSound(soundId, false, 1)
                }
            })
            .add(() => {
                this.cardSprite.visible = false;
                this.itemSprite.visible = true;
                this.itemSprite.position.z = 3;
                this.itemSprite.scale.x = 0; 
            })
            .to(this.itemSprite.scale, {
                x: this.meshSizeToKeep * 0.9,
                duration: duration / 2,
            });
    }

    closeCard(duration = 0.3) {
        gsap.timeline()
            .to(this.itemSprite.scale, {
                x: 0,
                duration: duration / 2,
            })
            .add(() => {
                this.cardSprite.visible = true;
                this.itemSprite.visible = false;
                this.itemSprite.position.z = -3;
                this.cardSprite.scale.x = 0;
            })
            .to(this.cardSprite.scale, {
                x: this.meshSizeToKeep,
                duration: duration / 2,
            });
    }

    /**
     * Called by Grid on window resize
     */
    resize(newSize, newPosition) {
        this.meshSizeToKeep = newSize

        // update card sprite
        this.cardSprite.position.copy(newPosition)
        this.cardSprite.scale.set(newSize, newSize, 1)

        // update item sprite if created
        if (this.itemSprite) {
            this.itemSprite.position.copy(newPosition)
            this.itemSprite.position.z = this.itemSprite.visible ? 3 : -3
            this.itemSprite.scale.set(
                this.itemSprite.visible ? newSize * 0.9 : 0,
                newSize * 0.9,
                newSize * 0.9
            )
        }
    }
}
