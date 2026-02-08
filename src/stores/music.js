import { ref } from 'vue'

const audio = new Audio('/music/z9-ontop.mp3')
audio.loop = true
audio.volume = 0.6

const isPlaying = ref(false)
const isReady = ref(false)

export function useMusic() {
  const play = async () => {
    try {
      await audio.play()
      isPlaying.value = true
      isReady.value = true
    } catch (e) {
      // browser block autoplay
      console.log('waiting for user interaction')
    }
  }

  const pause = () => {
    audio.pause()
    isPlaying.value = false
  }

  const toggle = () => {
    isPlaying.value ? pause() : play()
  }

  return {
    audio,
    isPlaying,
    isReady,
    play,
    pause,
    toggle
  }
}
