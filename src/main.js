import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { useMusic } from '@/stores/music'

const app = createApp(App)

app.use(router)
app.mount('#app')

// แก้ autoplay ถูก browser block
window.addEventListener(
  'click',
  () => {
    const { play } = useMusic()
    play()
  },
  { once: true }
)
