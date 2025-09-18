import Experience from '../Experience.js'

export default class GameManager {
    constructor(cards, raycastManager) {
        this.experience = new Experience()
        this.cards = cards
        this.raycastManager = raycastManager
        this.openedCards = []
        this.raycastManager.onCardClick = (card) => this.handleCardClick(card)
        this.totalCards = this.cards.length
        this.totalMatchedCards = 0
        this.totalMoves = 0
    }

    handleCardClick(card) {
        if (!card) return
        if (this.openedCards.includes(card)) return
        if (card.isMatched) return

        if (this.openedCards.length === 2) {
            this.closeAllOpened()
        }

        card.openCard()
        this.openedCards.push(card)

        if (this.openedCards.length === 2) {
            this.checkMatch()
        }
    }

    checkMatch(soundId = 'cardMatch') {
        const [card1, card2] = this.openedCards
        if (card1.itemId === card2.itemId) {
            this.experience.audioManager.playSound(soundId, false, 0.5)
            card1.isMatched = true
            card2.isMatched = true

            this.openedCards.splice(0, 2)
            this.totalMatchedCards += 2

            this.updateMovesCount()

            if (this.totalMatchedCards == this.totalCards) {
                this.onLevelComplete()
            }
        } else {
            setTimeout(() => {
                if (this.openedCards.includes(card1) && this.openedCards.includes(card2)) {
                    card1.closeCard()
                    card2.closeCard()
                    this.openedCards = []
                    this.updateMovesCount()
                }
            }, 1000)
        }
    }

    closeAllOpened() {
        this.openedCards.forEach(card => card.closeCard())
        this.openedCards = []
        this.updateMovesCount()
    }

    updateMovesCount() {
        this.totalMoves++
        this.experience.gameController.movesManager.updateMovesText(this.totalMoves)
    }

    onLevelComplete() {
        setTimeout(() => {
            this.experience.audioManager.playSound('win', false, 1)
        }, 500)
        this.experience.gameController.onLevelComplete(this.totalMoves)
    }
}
