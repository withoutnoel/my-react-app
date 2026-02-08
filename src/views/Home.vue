<template>
  <section
    class="min-h-screen flex items-center justify-center
           text-white relative overflow-hidden px-6"
  >
    <!-- BACKGROUND -->
    <div class="absolute inset-0 bg-dark-blue"></div>
    <div class="absolute inset-0 dark-flame"></div>

    <!-- CONTENT -->
    <div class="relative z-10 text-center perspective-wrap">

      <!-- CARD -->
      <div
        class="mx-auto mb-8
               w-40 h-40 md:w-48 md:h-48
               rounded-[26px]
               bg-white/10 backdrop-blur-xl
               border border-white/15
               flex items-center justify-center
               card-3d"
        :style="cardStyle"
        @mousemove="onMove"
        @mouseenter="onEnter"
        @mouseleave="onLeave"
      >
        <img
          src="/z9.png"
          alt="logo"
          class="w-32 md:w-36
                 drop-shadow-[0_0_28px_rgba(30,64,175,0.75)]
                 select-none"
          :style="innerStyle"
          draggable="false"
        />
      </div>

      <!-- TITLE -->
      <h1
        class="text-5xl md:text-7xl font-black
               tracking-[-0.05em]
               uppercase
               bg-gradient-to-r from-slate-100 via-blue-300 to-blue-600
               bg-clip-text text-transparent
               drop-shadow-[0_0_35px_rgba(30,64,175,0.7)]
               -skew-x-6"
      >
        NOELSEEKER
      </h1>

      <!-- SUB -->
      <p class="mt-2 text-xs tracking-[0.35em] text-blue-500/70 uppercase">
        Official Gang Portal
      </p>

      <!-- BUTTON -->
      <RouterLink to="/members" class="enter-btn mt-12">
        <span class="enter-glow"></span>
        <span class="enter-ripple"></span>
        <span class="enter-text">ENTER GANG</span>
        <span class="arrow">→</span>
      </RouterLink>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const x = ref(0)
const y = ref(0)
const hovering = ref(false)

const BASE_X = -3
const BASE_Y = 10

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

const onMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  const dx = (e.clientX - rect.left) / rect.width - 0.5
  const dy = (e.clientY - rect.top) / rect.height - 0.5

  x.value = clamp(dx * 6, -6, 6)
  y.value = clamp(dy * -6, -6, 6)
}

const onEnter = () => hovering.value = true
const onLeave = () => {
  hovering.value = false
  x.value = 0
  y.value = 0
}

const cardStyle = computed(() => ({
  transform: hovering.value
    ? `rotateX(${BASE_X + y.value}deg) rotateY(${BASE_Y + x.value}deg)`
    : `rotateX(${BASE_X}deg) rotateY(${BASE_Y}deg)`,
  transition: hovering.value
    ? 'transform 0.12s ease-out'
    : 'transform 0.6s cubic-bezier(.22,1,.36,1)',
  boxShadow: `
    0 45px 90px rgba(0,0,0,.45),
    inset 0 0 0 1px rgba(255,255,255,.08)
  `
}))

const innerStyle = computed(() => ({
  transform: hovering.value
    ? `translate(${x.value * 0.25}px, ${y.value * 0.25}px)`
    : 'translate(0,0)',
  transition: hovering.value
    ? 'transform 0.12s ease-out'
    : 'transform 0.4s ease'
}))
</script>

<style scoped>
/* ===== PERSPECTIVE ===== */
.perspective-wrap {
  perspective: 1500px;
}

.card-3d {
  transform-style: preserve-3d;
  will-change: transform;
}

/* ===== BACKGROUND ===== */
.bg-dark-blue {
  background:
    linear-gradient(
      180deg,
      #020205 0%,
      #030712 30%,
      #020617 55%,
      #020b1f 75%,
      #041633 100%
    );
}

.dark-flame {
  background:
    radial-gradient(
      ellipse at bottom center,
      rgba(30,64,175,0.35),
      transparent 70%
    );
  filter: blur(60px);
  animation: darkFlow 22s ease-in-out infinite alternate;
}

@keyframes darkFlow {
  to {
    transform: translateY(-80px) scale(1.2);
  }
}

/* ===== ENTER GANG BUTTON (REAL BUTTON) ===== */
.enter-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 14px;

  padding: 14px 36px;
  border-radius: 14px;

  background: linear-gradient(120deg,#1e3a8a,#2563eb,#3b82f6);
  color: white;
  font-weight: 700;
  letter-spacing: .25em;

  overflow: hidden;
  box-shadow:
    0 0 30px rgba(30,64,175,.7),
    0 18px 40px rgba(0,0,0,.55);

  transition: all .35s ease;
}

.enter-btn:hover {
  transform: translateY(-3px) scale(1.06);
  box-shadow:
    0 0 40px rgba(30,64,175,.9),
    0 28px 60px rgba(0,0,0,.7);
}

.enter-btn:active {
  animation: btnPress 0.25s ease-out forwards;
}

@keyframes btnPress {
  0% { transform: translateY(-3px) scale(1.06); }
  50% { transform: translateY(2px) scale(0.97); }
  100% { transform: translateY(0) scale(1); }
}

/* ===== RIPPLE ===== */
.enter-ripple {
  position: absolute;
  inset: 0;
  border-radius: 14px;
  background: radial-gradient(
    circle at center,
    rgba(255,255,255,0.35),
    transparent
  );
  opacity: 0;
  pointer-events: none;
}

.enter-btn:active .enter-ripple {
  animation: ripple 0.6s ease-out forwards;
}

@keyframes ripple {
  0% { opacity: 1; transform: scale(0); }
  100% { opacity: 0; transform: scale(1); }
}

/* ===== LIGHT SWEEP ===== */
.enter-glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(
    120deg,
    transparent 35%,
    rgba(255,255,255,.85),
    transparent 70%
  );
  opacity: 0;
  animation: sweep 2.4s linear infinite;
  animation-play-state: paused;
  pointer-events: none;
}

.enter-btn:hover .enter-glow {
  opacity: 1;
  animation-play-state: running;
}

@keyframes sweep {
  from { transform: translateX(-120%); }
  to { transform: translateX(120%); }
}

/* ===== TEXT ===== */
.enter-text,
.arrow {
  position: relative;
  z-index: 1;
}

.arrow {
  font-size: 20px;
  transition: transform .3s ease;
}

.enter-btn:hover .arrow {
  transform: translateX(6px);
}
</style>
