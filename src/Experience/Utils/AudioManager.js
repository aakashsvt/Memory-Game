import Experience from '../Experience.js'

let instance = null

export default class AudioManager {
    constructor() {
        if (instance) return instance
        instance = this

        this.experience = new Experience()
        this.resources = this.experience.resources
        this.sounds = this.resources.items 

        return this
    }

    playSound(id, loop = false, volume = 1) {
        const audio = this.sounds[id]
        if (audio) {
            audio.loop = loop
            audio.volume = volume
            audio.currentTime = 0 
            audio.play().catch(e => console.error("Error playing sound:", e))
        } else {
            console.warn(`Sound with ID '${id}' not found.`)
        }
    }

    pauseSound(id) {
        const audio = this.sounds[id]
        if (audio) audio.pause()
    }

    stopSound(id) {
        const audio = this.sounds[id]
        if (audio) {
            audio.pause()
            audio.currentTime = 0
        }
    }

    setVolume(id, volume) {
        const audio = this.sounds[id]
        if (audio) audio.volume = volume
    }
}
