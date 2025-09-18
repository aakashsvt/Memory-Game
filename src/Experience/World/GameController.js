import Experience from '../Experience.js'
import Environment from './Environment.js'
import RaycastManager from './RaycastManager.js'
import Grid from './Grid.js'
import GameManager from './GameManager.js'
import CardItemAllocater from './CardItemAllocater.js'
import { gridCardsCount } from '../Configs/LevelConfig.js'
import MovesManager from './MovesManager.js'
import TextHandler from '../Utils/TextHandler.js'
import UIManager from './UIManager.js'

export default class GameController {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.currentLevel = 1
        this.totalLevels = gridCardsCount.length
        this.isGameOver = false
        // Wait for resources
        this.resources.on('ready', () => {
            this.environment = new Environment()
            this.raycastManager = new RaycastManager()
            this.textHandler = new TextHandler(this.scene, this.experience.camera.frustumWidth)
            this.movesManager = new MovesManager()
            this.uiManager = new UIManager()
            this.loadLevel()
        })
    }
    
    loadLevel() {
        this.grid = new Grid(gridCardsCount[this.currentLevel -1])
        this.cardItemAllocater = new CardItemAllocater(this.grid.cards)
        this.gameManager = new GameManager(this.grid.cards, this.raycastManager)
        this.movesManager.onLevelLoad(this.currentLevel)
    }

    onLevelComplete(moves) {
        if(this.currentLevel == this.totalLevels) {
            this.isGameOver = true
        }
        this.uiManager.onLevelComplete(this.isGameOver)
        this.movesManager.onLevelComplete(moves, this.currentLevel)
        setTimeout(() => {
            this.clearLevel()        
            this.currentLevel++
        }, 2000)
    }

    resize() {
        this.grid.resize()
    }

    clearLevel() {
        if (this.grid && this.grid.cards) {
            this.grid.cards.forEach(card => {
                this.scene.remove(card.cardSprite)
                this.scene.remove(card.itemSprite)
            })
        }

        this.grid = null
        this.gameManager = null
    }

    onPlayAgain() {
        this.currentLevel = 1
        this.loadLevel()
        this.isGameOver = false
    }
}