<template>
  <section class="relative min-h-screen text-white">
    <!-- Background -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      style="background-image: url('/members-bg.jpg')"
    ></div>
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

    <!-- Content -->
    <div class="relative z-10 px-6 py-16 max-w-7xl mx-auto">

      <!-- Title -->
      <div class="text-center mb-14">
        <h1
          class="text-4xl md:text-5xl font-extrabold tracking-tight
                 bg-gradient-to-r from-white via-blue-300 to-blue-500
                 bg-clip-text text-transparent"
        >
          Noelseeker
        </h1>

        <p class="text-blue-400 tracking-[0.35em] mt-3 text-sm">
          OFFICIAL MEMBER LIST
        </p>

        <!-- Search -->
        <div class="mt-10 max-w-3xl mx-auto">
          <div
            class="relative flex items-center
                   rounded-full px-6 py-4
                   backdrop-blur-xl
                   bg-white/5
                   border border-white/20
                   focus-within:bg-white/10
                   focus-within:border-blue-400/70
                   focus-within:shadow-[0_0_35px_rgba(59,130,246,0.45)]"
          >
            <svg
              class="w-5 h-5 mr-4 text-white/40"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
              />
            </svg>

            <input
              v-model="search"
              type="text"
              placeholder="Find Member..."
              class="w-full bg-transparent text-white placeholder-white/40 outline-none"
            />
          </div>
        </div>
      </div>

      <!-- Members -->
      <div class="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="member in filteredMembers"
          :key="member.name"
          class="relative rounded-3xl overflow-hidden
                 bg-white/5 backdrop-blur-xl
                 border border-white/10
                 shadow-2xl
                 transition-all duration-300
                 hover:-translate-y-2
                 hover:shadow-blue-500/30"
        >
          <!-- Top -->
          <div class="h-28 bg-gradient-to-b from-blue-500 to-blue-700"></div>

          <!-- Avatar -->
          <div class="absolute top-14 left-6">
            <img
              :src="member.avatar"
              class="w-20 h-20 rounded-full
                     border-4 border-[#0b1324]
                     shadow-xl object-cover"
            />
          </div>

          <!-- Info -->
          <div class="pt-12 px-6 pb-6">
            <h3 class="text-lg font-bold">
              {{ member.name }}
            </h3>

            <p
              class="mt-2 text-[11px] tracking-[0.12em] font-semibold uppercase"
              :class="{
                'text-blue-400': member.role === 'LEADER',
                'text-yellow-400': member.role === 'FOUNDER'
              }"
            >
              {{ member.role }}
            </p>

            <!-- PROFILE BUTTON -->
            <a
              :href="member.facebook"
              target="_blank"
              class="profile-btn mt-6"
            >
              <span class="btn-glow"></span>
              <span class="btn-ripple"></span>

              <span class="btn-text">
                <span class="font-bold">f</span>
                Profile
              </span>
              <span class="arrow">›</span>
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = ref('')

const members = ref([
  {
    name: 'Noel Seeker',
    role: 'FOUNDER',
    avatar: '/members/NoelSeeker.png',
    facebook: 'https://www.facebook.com/noel.hunter.220267'
  },
  {
    name: 'Junior Tiramisu',
    role: 'FOUNDER',
    avatar: '/members/JuniorTiramisu.png',
    facebook: 'https://www.facebook.com/junior.clinton.515532'
  },
  {
    name: 'Noah Raklaewjaijeb',
    role: 'FOUNDER',
    avatar: '/members/NoahRaklaewjaijeb.png',
    facebook: 'https://www.facebook.com/noahraklaewjaijeb'
  },
  {
    name: 'Peear Slick',
    role: 'LEADER',
    avatar: '/members/PeearSlick.png',
    facebook: 'https://www.facebook.com/peear.slick'
  },

  /* ===== เพิ่มใหม่ 5 คน ===== */
  {
    name: 'nongrachel ィ ',
    role: 'LEADER',
    avatar: '/members/nongrachel.png',
    facebook: 'https://www.facebook.com/rachel.rachel.112187'
  },
  {
    name: 'Cheྀིrryblossom珠',
    role: 'MEMBER',
    avatar: '/members/Cheྀིrryblossom.png',
    facebook: 'https://www.facebook.com/mabel.22300'
  },
  {
    name: 'Ava Furystark',
    role: 'MEMBER',
    avatar: '/members/AvaFurystark.png',
    facebook: 'https://www.facebook.com/ava.furystark'
  },
  {
    name: 'Adéle',
    role: 'MEMBER',
    avatar: '/members/Adéle.png',
    facebook: 'https://www.facebook.com/profile.php?id=61576314810995'
  },

])

const filteredMembers = computed(() =>
  members.value.filter(m =>
    m.name.toLowerCase().includes(search.value.toLowerCase())
  )
)
</script>

<style scoped>
/* ===== PROFILE BUTTON ===== */
.profile-btn {
  position: relative;
  height: 44px;
  width: 100%;
  border-radius: 14px;

  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.15);
  backdrop-filter: blur(12px);

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;

  color: white;
  font-size: 14px;
  overflow: hidden;

  transition: all .35s ease;
}

.profile-btn:hover {
  background: rgba(255,255,255,0.18);
  transform: translateY(-2px) scale(1.03);
}

.profile-btn:active {
  animation: press 0.25s ease-out forwards;
}

@keyframes press {
  0% { transform: translateY(-2px) scale(1.03); }
  50% { transform: translateY(2px) scale(0.97); }
  100% { transform: translateY(0) scale(1); }
}

.btn-ripple {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,.35), transparent);
  opacity: 0;
}

.profile-btn:active .btn-ripple {
  animation: ripple 0.6s ease-out forwards;
}

@keyframes ripple {
  from { opacity: 1; transform: scale(0); }
  to { opacity: 0; transform: scale(1); }
}

.btn-glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(
    120deg,
    transparent 35%,
    rgba(255,255,255,.7),
    transparent 70%
  );
  opacity: 0;
  animation: sweep 2.4s linear infinite;
  animation-play-state: paused;
}

.profile-btn:hover .btn-glow {
  opacity: 1;
  animation-play-state: running;
}

@keyframes sweep {
  from { transform: translateX(-120%); }
  to { transform: translateX(120%); }
}

.btn-text,
.arrow {
  position: relative;
  z-index: 1;
}

.arrow {
  opacity: 0.6;
  transition: transform .3s ease;
}

.profile-btn:hover .arrow {
  transform: translateX(6px);
}
</style>
