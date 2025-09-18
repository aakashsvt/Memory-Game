import * as THREE from 'three'
import Experience from '../Experience.js'
import gsap from 'gsap'
import confetti from 'canvas-confetti'

let instance = null

export default class UIManager {
    constructor() {
        if (instance) {
            return instance
        }
        instance = this
        this.experience = new Experience()
        this.getUIElements()
        this.addEventListeners()
    }

    getUIElements() {
        this.canvas = document.querySelector('.webgl')
        this.loadingScreen = document.querySelector('.loading-screen')
        this.loadingBarFill = document.querySelector('.loading-bar-fill')
        this.playButton = document.querySelector('.play-btn')
        this.continueButton = document.querySelector('.continue-btn')
        this.startScreen = document.querySelector('.start-screen')
        this.continueScreen = document.querySelector('.continue-screen')
        this.background = document.querySelector('.background-div')
        this.playAgainScreen = document.querySelector('.over-screen')
        this.playAgainBtn = document.querySelector('.play-again-btn')
    }

    addEventListeners() {
        this.playButton.addEventListener('click', () => {
            this.playButton.disabled = true
            setTimeout(() => {
                this.startScreenAnimation()
            }, 200)
        })

        this.continueButton.addEventListener('click', () => {
            setTimeout(() => {
                this.continueScreenUpAnimation()
            }, 200)
        })

        this.playAgainBtn.addEventListener('click', () => {
            setTimeout(() => {
                this.onPlayAgain()
            }, 200)
        })

    }

    fireConfettiFireworks() {
        const duration = 3 * 1000
        const animationEnd = Date.now() + duration
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

        const randomInRange = (min, max) =>
            Math.random() * (max - min) + min

        const interval = window.setInterval(() => {
            const timeLeft = animationEnd - Date.now()

            if (timeLeft <= 0) {
                return clearInterval(interval)
            }

            const particleCount = 50 * (timeLeft / duration)

            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            })

            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            })
        }, 250)
    }

    onLevelComplete(isGameOver) {
        this.fireConfettiFireworks()
        if (!isGameOver) {
            setTimeout(() => {
                this.showContinueScreen()
            }, 2000)
        }
        else {
            this.showPlayAgainScreen()
        }
    }

    showContinueScreen() {
        this.continueScreenDownAnimation()
    }

    toggleElementVisibility(element, action = 'toggle') {
        if (!element) return;

        if (action === 'show') {
            element.style.display = 'flex';
        }
        else if (action === 'hide') {
            element.style.display = 'none';
        }
        else if (action === 'toggle') {
            const isVisible = element.style.display === 'flex';
            element.style.display = isVisible ? 'none' : 'flex';
        }
    }

    updateLoadingBar(value) {
        if (!this.loadingBarFill) return;
        const clamped = Math.max(0, Math.min(100, value))
        gsap.to(this.loadingBarFill, {
            width: `${clamped}%`,
            duration: 0.3,
            ease: "power2.out"
        })

        if (value == 100) {
            this.hideLoadingScreen()
        }
    }

    hideLoadingScreen() {
        setTimeout(() => {
            this.toggleElementVisibility(this.loadingScreen, 'hide')
        }, 1000)

        setTimeout(() => {
            this.toggleElementVisibility(this.startScreen, 'show')
        }, 1000)
    }

    startScreenAnimation() {
        gsap.to(this.background, {
            top: "-100%",
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
                this.background.style.top = "0%"
                this.toggleElementVisibility(this.background, 'hide')
                this.toggleElementVisibility(this.startScreen, 'hide')
                this.experience.gameController.raycastManager.enableRaycast()
            }
        })
    }

    continueScreenDownAnimation() {
        this.experience.gameController.raycastManager.disableRaycast()
        this.background.style.top = '-100%'
        this.toggleElementVisibility(this.background, 'show')
        this.toggleElementVisibility(this.continueScreen, 'show')

        gsap.to(this.background, {
            top: "0%",
            duration: 1,
            ease: "power2.inOut",
        })
    }

    playAgainScreenDownAnimation() {
        this.experience.gameController.raycastManager.disableRaycast()
        this.background.style.top = '-100%'
        this.toggleElementVisibility(this.background, 'show')
        this.toggleElementVisibility(this.playAgainScreen, 'show')

        gsap.to(this.background, {
            top: "0%",
            duration: 1,
            ease: "power2.inOut",
        })
    }

    continueScreenUpAnimation() {
        this.experience.gameController.raycastManager.disableRaycast()
        this.background.style.top = '0%'

        gsap.to(this.background, {
            top: "-100%",
            duration: 1,
            ease: "power2.inOut",
            onStart: () => {
                this.experience.gameController.loadLevel()
            },
            onComplete: () => {
                this.background.style.top = "0%"
                this.toggleElementVisibility(this.background, 'hide')
                this.toggleElementVisibility(this.continueScreen, 'hide')
                this.experience.gameController.raycastManager.enableRaycast()
            }
        })
    }

    playAgainScreenUpAnimation() {
        this.experience.gameController.raycastManager.disableRaycast()
        this.background.style.top = '0%'

        gsap.to(this.background, {
            top: "-100%",
            duration: 1,
            ease: "power2.inOut",
            onStart: () => {
                this.experience.gameController.onPlayAgain()
            },
            onComplete: () => {
                this.background.style.top = "0%"
                this.toggleElementVisibility(this.background, 'hide')
                this.toggleElementVisibility(this.playAgainScreen, 'hide')
                this.experience.gameController.raycastManager.enableRaycast()
            }
        })
    }

    showPlayAgainScreen() {
        setTimeout(() => {
            this.playAgainScreenDownAnimation()
        }, 2000)
    }

    onPlayAgain() {
        this.playAgainScreenUpAnimation()
    }
}
