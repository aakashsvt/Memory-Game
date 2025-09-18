import Experience from '../Experience.js'
import { itemsConfig } from '../Configs/ItemsConfig.js'

export default class CardItemAllocater {
    constructor(cardsArray) {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.cardsArray = cardsArray
        this.itemsConfig = itemsConfig
        this.allocateItem()
    }

    allocateItem() {
        let availableItems = [...itemsConfig];
        let cards = [...this.cardsArray];

        while (cards.length > 0 && availableItems.length > 0) {
            const cardIndex1 = Math.floor(Math.random() * cards.length);
            const card1 = cards.splice(cardIndex1, 1)[0];

            const cardIndex2 = Math.floor(Math.random() * cards.length);
            const card2 = cards.splice(cardIndex2, 1)[0];

            const itemIndex = Math.floor(Math.random() * availableItems.length);
            const item = availableItems.splice(itemIndex, 1)[0];

            this.setCardItem(card1, item)
            this.setCardItem(card2, item)
        }
    }

    setCardItem(card, item) {
        card.setItemTexture(item.textureName)
        card.setItemMaterial()
        card.setItemId(item.id)
        card.setItem()
    }
}
