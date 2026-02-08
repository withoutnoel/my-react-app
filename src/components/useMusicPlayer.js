// src/components/useMusicPlayer.js
import { ref } from 'vue'

/* 🔒 audio ตัวเดียวทั้งเว็บ */
let audio = null

const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)

export function useMusicPlayer() {
  if (!audio) {
    audio = new Audio('/music/z9-ontop.mp3')
    audio.loop = true
    audio.volume = 0.6

    audio.addEventListener('timeupdate', () => {
      currentTime.value = audio.currentTime
    })

    audio.addEventListener('loadedmetadata', () => {
      duration.value = audio.duration
    })

    audio.addEventListener('pause', () => {
      isPlaying.value = false
    })

    audio.addEventListener('play', () => {
      isPlaying.value = true
    })
  }

  const play = async () => {
    try {
      await audio.play()
    } catch (e) {
      console.log('Autoplay blocked')
    }
  }

  const pause = () => {
    audio.pause()
  }

  const toggle = () => {
    isPlaying.value ? pause() : play()
  }

  const setTime = (time) => {
    audio.currentTime = time
  }

  return {
    isPlaying,
    play,
    pause,
    toggle,
    currentTime,
    duration,
    setTime
  }
}
