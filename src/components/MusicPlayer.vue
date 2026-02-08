<template>
  <!-- FLOAT MUSIC BUTTON -->
  <button
    v-if="!open"
    class="float-btn"
    @click="open = true"
  >
    <svg viewBox="0 0 24 24" class="bars" :class="{ active: isPlaying }">
      <rect x="4" y="9" width="2" height="6"/>
      <rect x="9" y="6" width="2" height="12"/>
      <rect x="14" y="4" width="2" height="16"/>
      <rect x="19" y="8" width="2" height="8"/>
    </svg>
  </button>

  <!-- PLAYER -->
  <transition name="player">
    <div
      v-if="open"
      class="player-card"
      :class="{ playing: isPlaying }"
    >
      <!-- CLOSE -->
      <button class="close-btn" @click="open = false">✕</button>

      <!-- COVER -->
      <img
        class="cover"
        src="https://i.ytimg.com/vi/6Vv8AwI_PRk/hqdefault.jpg"
      />

      <!-- INFO -->
      <div class="info">
        <div class="title green">
          maximus! - Newjeans ( Official Video )
        </div>
        <div class="artist">maximus!</div>

        <!-- PROGRESS -->
        <div
          class="progress"
          :class="{ playing: isPlaying }"
          @click="seek"
        >
          <span :style="{ width: progress + '%' }"></span>
        </div>
      </div>

      <!-- PLAY / PAUSE -->
      <button class="play" @click="toggle">
        <svg v-if="!isPlaying" viewBox="0 0 24 24">
          <polygon points="8,5 19,12 8,19" />
        </svg>
        <svg v-else viewBox="0 0 24 24">
          <rect x="6" y="5" width="4" height="14"/>
          <rect x="14" y="5" width="4" height="14"/>
        </svg>
      </button>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useMusic } from '@/stores/music'

const { isPlaying, play, toggle, currentTime, duration, setTime } = useMusic()
const open = ref(false)

/* progress bar */
const progress = computed(() => {
  if (!duration?.value) return 0
  return Math.min(100, (currentTime.value / duration.value) * 100)
})

/* seek */
const seek = (e) => {
  if (!duration?.value) return
  const rect = e.currentTarget.getBoundingClientRect()
  let percent = (e.clientX - rect.left) / rect.width
  percent = Math.min(1, Math.max(0, percent))
  setTime(percent * duration.value)
}

/* autoplay */
onMounted(() => {
  play()
})
</script>

<style scoped>
/* ===== TRANSITION ===== */
.player-enter-active,
.player-leave-active {
  transition: all .35s ease;
}
.player-enter-from,
.player-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(.95);
}

/* ===== FLOAT BUTTON ===== */
.float-btn {
  position: fixed;
  bottom: 14px;
  right: 14px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0,0,0,.4);
  cursor: pointer;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
}
.float-btn svg {
  width: 20px;
  fill: #000;
}

/* ===== FAKE MUSIC BARS ===== */
.bars rect {
  transform-origin: bottom;
  animation: none;
}
.bars.active rect:nth-child(1) {
  animation: fakeBar 0.5s infinite ease-in-out;
}
.bars.active rect:nth-child(2) {
  animation: fakeBar 0.35s infinite ease-in-out;
}
.bars.active rect:nth-child(3) {
  animation: fakeBar 0.6s infinite ease-in-out;
}
.bars.active rect:nth-child(4) {
  animation: fakeBar 0.4s infinite ease-in-out;
}
@keyframes fakeBar {
  0%   { transform: scaleY(.3); opacity: .5; }
  50%  { transform: scaleY(1);  opacity: 1; }
  100% { transform: scaleY(.4); opacity: .6; }
}

/* ===== PLAYER CARD ===== */
.player-card {
  position: fixed;
  bottom: 12px;
  right: 12px;
  width: 320px;
  height: 70px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(135deg, #111, #1a1a1a);
  color: white;
  border-radius: 18px;
  box-shadow: 0 20px 50px rgba(0,0,0,.6);
  z-index: 60;
}
.player-card.playing {
  box-shadow:
    0 0 30px rgba(255,255,255,.15),
    0 20px 50px rgba(0,0,0,.6);
}

/* ===== CLOSE ===== */
.close-btn {
  position: absolute;
  top: -10px;
  right: -10px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,.9);
  color: #000;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0,0,0,.35);
}

/* ===== COVER ===== */
.cover {
  width: 46px;
  height: 46px;
  border-radius: 10px;
  object-fit: cover;
}

/* ===== INFO ===== */
.info {
  flex: 1;
  min-width: 0;
}
.title {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.title.green {
  color: #22c55e;
}
.artist {
  font-size: 11px;
  opacity: .6;
  margin-bottom: 6px;
}

/* ===== PROGRESS (หลอนเฉพาะหลอด) ===== */
.progress {
  position: relative;
  height: 3px;
  background: #333;
  border-radius: 3px;
  cursor: pointer;
  overflow: hidden;
}
.progress span {
  position: relative;
  z-index: 2;
  display: block;
  height: 100%;
  background: #fff;
  border-radius: 3px;
  transition: width .2s linear;
}

/* แสงไหลหลอน */
.progress.playing::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(34,197,94,.7),
    transparent
  );
  animation: hauntMove 1.4s infinite linear;
}

/* กระพริบเบา ๆ */
.progress.playing span {
  animation: hauntPulse 1.2s infinite ease-in-out;
}

@keyframes hauntMove {
  0%   { transform: translateX(-120%); }
  100% { transform: translateX(120%); }
}

@keyframes hauntPulse {
  0%   { opacity: .5; }
  50%  { opacity: 1; }
  100% { opacity: .6; }
}

/* ===== PLAY ===== */
.play {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.play svg {
  width: 16px;
  fill: #000;
}

/* ===== MOBILE ===== */
@media (max-width: 768px) {
  .player-card {
    width: 260px;
    height: 62px;
    right: 8px;
    bottom: 10px;
  }
  .title {
    font-size: 12px;
  }
}
</style>
