import Experience from '../Experience.js'
import TextHandler from '../Utils/TextHandler.js'
import * as THREE from 'three'

export default class MovesManager {
    constructor() {
        this.experience = new Experience()
        this.textHandler = new TextHandler(this.experience.scene)
        this.camera = this.experience.camera

        this.instantiateMovesText()
        this.instantiateBestMovesText()
    }

    instantiateMovesText() {
        this.movesText = this.textHandler.createText({
            text: 'Moves : 0',
            color: '#ffffff',
            maxWidth: 4.5,
            position: new THREE.Vector3(0, this.camera.frustumHeight / 2 - 0.5, 0),
            anchorX: 'center',
            anchorY: 'top',
            font: '/fonts/happy-monkey.ttf',
            outlineColor: '#6384b5',
            outlineWidth: 0.04
        })
    }

    instantiateBestMovesText() {
        this.bestMovesText = this.textHandler.createText({
            text: 'Best Moves : -',
            color: '#ffffff',
            maxWidth: 6.5,
            position: new THREE.Vector3(0, -(this.camera.frustumHeight / 2 - 0.5), 0),
            anchorX: 'center',
            anchorY: 'bottom',
            font: '/fonts/happy-monkey.ttf',
            outlineColor: '#6384b5',
            outlineWidth: 0.04
        })
    }

    onLevelLoad(level) {
        this.resetMovesCount()
        const bestMoves = this.fetchBestMoves(level)
        this.updateBestMovesText(bestMoves)
    }

    onLevelComplete(currentMoves, currentLevel) {
        const bestMovesData = JSON.parse(localStorage.getItem('bestMoves')) || {}
        const prevBest = bestMovesData[currentLevel]

        if (!prevBest || currentMoves < prevBest) {
            bestMovesData[currentLevel] = currentMoves
            localStorage.setItem('bestMoves', JSON.stringify(bestMovesData))
        }

        const bestMoves = bestMovesData[currentLevel]
        this.updateBestMovesText(bestMoves)
    }

    resize() {
        const baseHeight = 10 
        const scaleFactor = this.camera.frustumHeight / baseHeight

        this.movesText.scale.setScalar(scaleFactor)
        this.bestMovesText.scale.setScalar(scaleFactor)

        this.movesText.position.set(0, this.camera.frustumHeight / 2 - 0.5, 0)
        this.bestMovesText.position.set(0, -(this.camera.frustumHeight / 2 - 0.5), 0)
    }


    updateMovesText(moves) {
        this.textHandler.updateText(this.movesText, `Moves : ${moves}`)
    }

    resetMovesCount() {
        this.totalMoves = 0
        this.updateMovesText(this.totalMoves)
    }

    updateBestMovesText(bestMoves) {
        const displayValue = bestMoves !== null ? bestMoves : '-'
        this.textHandler.updateText(this.bestMovesText, `Best Moves : ${displayValue}`)
    }

    setBestMoves(level, moves) {
        const bestMovesData = JSON.parse(localStorage.getItem('bestMoves')) || {}

        if (!bestMovesData[level] || moves < bestMovesData[level]) {
            bestMovesData[level] = moves
            localStorage.setItem('bestMoves', JSON.stringify(bestMovesData))
        }
    }

    fetchBestMoves(level) {
        const bestMovesData = JSON.parse(localStorage.getItem('bestMoves')) || {}
        return bestMovesData[level] || null
    }
}
