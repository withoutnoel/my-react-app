<template>
  <div class="min-h-screen bg-[#020617] overflow-hidden">
    <RouterView v-slot="{ Component, route }">
      <transition
        name="smooth"
        mode="out-in"
      >
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </RouterView>

    <!-- music player ลอย (ไม่โดน transition) -->
    <MusicPlayer />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import MusicPlayer from '@/components/MusicPlayer.vue'
</script>

<style>
/* ===== SMOOTH PAGE TRANSITION (เนียน ไม่กระตุก) ===== */

.smooth-enter-active,
.smooth-leave-active {
  transition:
    transform .45s cubic-bezier(.22,1,.36,1),
    opacity   .35s ease;
  will-change: transform, opacity;
}

/* หน้าเข้า */
.smooth-enter-from {
  opacity: 0;
  transform: translateX(28px);
}

/* หน้าออก */
.smooth-leave-to {
  opacity: 0;
  transform: translateX(-24px);
}

/* ช่วยให้ลื่นขึ้น */
* {
  backface-visibility: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Ensure the app root and document background match the dark UI to avoid flashes */
html, body, #app {
  background: #020617;
}
</style>
