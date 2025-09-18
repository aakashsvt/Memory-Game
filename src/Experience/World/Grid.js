import * as THREE from 'three' 
import Experience from '../Experience.js' 
import Card from './Card.js'

export default class Grid {
    constructor(cardCount) {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.sizes = this.experience.sizes
        this.camera = this.experience.camera
        this.cardCount = cardCount
        this.cards = []
        this.generateGrid()

        // window.addEventListener('resize', () => {
        //     this.resize()
        // })
    }

    computeGridLayout() {
        const isMobile = window.innerWidth < 500
        const cardCount = this.cardCount

        const marginX = this.camera.frustumWidth * 0.05
        const marginY = this.camera.frustumHeight * 0.15

        const usableWidth = this.camera.frustumWidth - 2 * marginX
        const usableHeight = this.camera.frustumHeight - 2 * marginY

        const minCols = isMobile ? 3 : 5
        const maxCols = isMobile ? 4 : 8

        let bestCols = minCols
        let bestRows = Math.ceil(cardCount / bestCols)
        let screenAspect = usableWidth / usableHeight
        let bestDiff = Infinity

        for (let cols = minCols; cols <= maxCols; cols++) {
            const rows = Math.ceil(cardCount / cols)
            const gridAspect = cols / rows
            const diff = Math.abs(gridAspect - screenAspect)
            if (diff < bestDiff) {
                bestDiff = diff
                bestCols = cols
                bestRows = rows
            }
        }

        this.cols = bestCols
        this.rows = bestRows

        const gap = 0.05
        const cellWidth = (usableWidth - (this.cols - 1) * gap) / this.cols
        const cellHeight = (usableHeight - (this.rows - 1) * gap) / this.rows
        const cardSize = Math.min(cellWidth, cellHeight)

        const gridWidth = this.cols * cardSize + (this.cols - 1) * gap
        const gridHeight = this.rows * cardSize + (this.rows - 1) * gap

        const offsetX = -gridWidth / 2
        const offsetY = -gridHeight / 2

        return { cardSize, gap, offsetX, offsetY }
    }

    generateGrid() {
        const { cardSize, gap, offsetX, offsetY } = this.computeGridLayout()

        let cardIndex = 0
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                if (cardIndex >= this.cardCount) break

                const x = offsetX + j * (cardSize + gap) + cardSize / 2
                const y = (offsetY + i * (cardSize + gap) + cardSize / 2) * -1

                const card = new Card({ x, y, z: 0 }, cardIndex + 1, cardSize)
                card.cardSprite.scale.set(cardSize, cardSize, 1)
                this.scene.add(card.cardSprite)
                this.cards.push(card)

                cardIndex++
            }
        }
    }

    resize() {
        const { cardSize, gap, offsetX, offsetY } = this.computeGridLayout()

        let cardIndex = 0
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                if (cardIndex >= this.cardCount) break

                const x = offsetX + j * (cardSize + gap) + cardSize / 2
                const y = (offsetY + i * (cardSize + gap) + cardSize / 2) * -1

                const card = this.cards[cardIndex]
                card.meshSizeToKeep = cardSize

                // Update card sprite
                card.cardSprite.position.set(x, y, 0)
                card.cardSprite.scale.set(cardSize, cardSize, 1)

                // Update item sprite
                if (card.itemSprite) {
                    card.itemSprite.position.set(x, y, card.itemSprite.visible ? 3 : -3)
                    card.itemSprite.scale.set(
                        card.itemSprite.visible ? cardSize * 0.9 : 0,
                        cardSize * 0.9,
                        cardSize * 0.9
                    )
                }

                cardIndex++
            }
        }
    }
}
