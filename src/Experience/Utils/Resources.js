import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import EventEmitter from './EventEmitter.js'
import UIManager from '../World/UIManager.js'

export default class Resources extends EventEmitter {
    constructor(sources) {
        super()

        this.sources = sources

        this.items = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        this.setLoaders()
        this.startLoading()
        this.uiManager = new UIManager()
    }

    setLoaders() {
        this.loaders = {}
        this.loaders.gltfLoader = new GLTFLoader()
        this.loaders.textureLoader = new THREE.TextureLoader()
        this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader()
        this.loaders.audioLoader = new THREE.AudioLoader()
    }

    startLoading() {
        // Load each source
        for (const source of this.sources) {
            if (source.type === 'gltfModel') {
                this.loaders.gltfLoader.load(
                    source.path,
                    (file) => {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if (source.type === 'texture') {
                this.loaders.textureLoader.load(
                    source.path,
                    (file) => {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if (source.type === 'cubeTexture') {
                this.loaders.cubeTextureLoader.load(
                    source.path,
                    (file) => {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if (source.type === 'audio') {
                this.loaders.audioLoader.load(
                    source.path,
                    (buffer) => {
                        // Create an <audio> element to match your AudioManager API
                        const audio = document.createElement('audio')
                        audio.src = source.path
                        audio.preload = 'auto'

                        // Store buffer too in case you want Web Audio later
                        audio._buffer = buffer

                        this.sourceLoaded(source, audio)
                    },
                    undefined,
                    (err) => console.error(`Error loading audio: ${source.path}`, err)
                )
            }
        }
    }

    sourceLoaded(source, file) {
        this.items[source.name] = file

        this.loaded++
        this.updateLoadingBar()

        if (this.loaded === this.toLoad) {
            this.trigger('ready')
        }
    }

    updateLoadingBar() {
        const progress = (this.loaded / this.toLoad) * 100
        console.log('loading bar progress', progress);
        this.uiManager.updateLoadingBar(progress)
    }
}
