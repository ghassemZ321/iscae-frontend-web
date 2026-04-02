<template>
  <div class="app-layout">

    <!-- ══ SIDEBAR ══ -->
    <aside class="sidebar" :class="{ open: sidebarOpen }">

      <!-- Logo -->
      <div class="sb-logo">
        <div class="sb-logo-circle">
          <img src="/logo-iscae.png" alt="ISCAE" />
        </div>
        <div>
          <div class="sb-logo-title">ISCAE</div>
          <div class="sb-logo-sub">Espace Réclamations</div>
        </div>
      </div>

      <!-- User Card -->
      <div class="sb-user-card">
        <div class="sb-user-avatar">
          <span>A</span>
          <div class="sb-user-online"></div>
        </div>
        <div class="sb-user-info">
          <div class="sb-user-name">Ahmed Mohamed</div>
          <div class="sb-user-meta">
            <span class="sb-tag">L2</span>
            <span class="sb-tag">Informatique</span>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <div class="sb-nav-label">NAVIGATION</div>
      <nav class="sb-nav">

        <router-link to="/accueil" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <span>Accueil</span>
        </router-link>

        <router-link to="/notes" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </div>
          <span>Mes Notes</span>
        </router-link>

        <router-link to="/reclamations" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <span>Réclamations</span>
        </router-link>

        <router-link to="/notifications" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
          </div>
          <span>Notifications</span>
          <div v-if="notifsNonLues > 0" class="sb-badge">{{ notifsNonLues }}</div>
        </router-link>

        <router-link to="/profil" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <span>Mon Profil</span>
        </router-link>

      </nav>

      <!-- New Réclamation CTA -->
      <div class="sb-cta">
        <router-link to="/reclamations/new" class="sb-cta-btn" @click="sidebarOpen=false">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
          Nouvelle réclamation
        </router-link>
      </div>

      <!-- Logout -->
      <div class="sb-footer">
        <button class="sb-logout" @click="deconnecter">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
          </svg>
          Se déconnecter
        </button>
      </div>

    </aside>

    <!-- Overlay mobile -->
    <div class="sb-overlay" :class="{ show: sidebarOpen }" @click="sidebarOpen=false"></div>

    <!-- ══ MAIN ══ -->
    <div class="main-wrapper">

      <!-- Topbar -->
      <header class="topbar">
        <button class="tb-toggle" @click="sidebarOpen=!sidebarOpen">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
          </svg>
        </button>

        <!-- Breadcrumb -->
        <div class="tb-breadcrumb">
          <span class="tb-breadcrumb-home">ISCAE</span>
          <span class="tb-breadcrumb-sep">/</span>
          <span class="tb-breadcrumb-current">{{ pageTitle }}</span>
        </div>

        <div class="tb-right">

          <!-- Search -->
          <div class="tb-search">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input placeholder="Rechercher..." />
          </div>

          <!-- Notif -->
          <router-link to="/notifications" class="tb-icon-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <span v-if="notifsNonLues > 0" class="tb-notif-dot"></span>
          </router-link>

          <!-- Avatar -->
          <router-link to="/profil" class="tb-avatar">
            <img src="https://ui-avatars.com/api/?name=Ahmed+Mohamed&background=1B3A6B&color=fff&size=80" alt="avatar" />
            <div class="tb-avatar-info">
              <div class="tb-avatar-name">Ahmed Mohamed</div>
              <div class="tb-avatar-role">Étudiant</div>
            </div>
          </router-link>

        </div>
      </header>

      <!-- Page content -->
      <main class="main-content">
        <RouterView />
      </main>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute, RouterView } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router     = useRouter()
const route      = useRoute()
const authStore  = useAuthStore()
const sidebarOpen= ref(false)
const notifsNonLues = ref(2)

const pageTitles = {
  '/accueil':          'Accueil',
  '/notes':            'Mes Notes',
  '/reclamations':     'Mes Réclamations',
  '/reclamations/new': 'Nouvelle Réclamation',
  '/notifications':    'Notifications',
  '/profil':           'Mon Profil',
}
const pageTitle = computed(() => pageTitles[route.path] || 'ISCAE')

function deconnecter() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.app-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

/* ════════════════════════════
   SIDEBAR
════════════════════════════ */
.sidebar {
  width: 270px;
  background: #0a1628;
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 200;
  transition: transform .3s cubic-bezier(.4,0,.2,1);
  overflow-y: auto;
  overflow-x: hidden;
}

/* Logo */
.sb-logo {
  display: flex;
  align-items: center;
  gap: .875rem;
  padding: 1.5rem 1.25rem 1.25rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.sb-logo-circle {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(255,255,255,0.1);
}
.sb-logo-circle img { width: 32px; height: 32px; object-fit: contain; }
.sb-logo-title { font-size: 1.05rem; font-weight: 800; color: #fff; letter-spacing: 1.5px; }
.sb-logo-sub   { font-size: .65rem; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: .8px; margin-top: 1px; }

/* User Card */
.sb-user-card {
  margin: 1rem .875rem;
  background: linear-gradient(135deg, rgba(46,117,182,0.25), rgba(46,117,182,0.1));
  border: 1px solid rgba(46,117,182,0.25);
  border-radius: 14px;
  padding: .875rem 1rem;
  display: flex;
  align-items: center;
  gap: .75rem;
}
.sb-user-avatar {
  width: 40px; height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2E75B6, #1B3A6B);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; color: #fff; font-size: 1rem;
  flex-shrink: 0;
  position: relative;
}
.sb-user-online {
  position: absolute;
  bottom: 1px; right: 1px;
  width: 9px; height: 9px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #0a1628;
}
.sb-user-name { font-size: .85rem; font-weight: 600; color: #fff; }
.sb-user-meta { display: flex; gap: .35rem; margin-top: .3rem; }
.sb-tag {
  font-size: .65rem; font-weight: 600;
  background: rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.6);
  padding: .1rem .45rem;
  border-radius: 50px;
}

/* Nav label */
.sb-nav-label {
  font-size: .62rem; font-weight: 700;
  color: rgba(255,255,255,0.25);
  letter-spacing: 1.2px;
  padding: .75rem 1.25rem .4rem;
}

/* Nav links */
.sb-nav {
  display: flex;
  flex-direction: column;
  gap: .2rem;
  padding: 0 .875rem;
  flex: 1;
}
.sb-link {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .72rem .875rem;
  border-radius: 12px;
  text-decoration: none;
  color: rgba(255,255,255,0.5);
  font-size: .875rem;
  font-weight: 500;
  transition: all .2s;
  position: relative;
}
.sb-link:hover {
  background: rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.85);
}
.sb-link.router-link-active {
  background: linear-gradient(135deg, rgba(46,117,182,0.35), rgba(46,117,182,0.15));
  color: #fff;
  font-weight: 600;
  border: 1px solid rgba(46,117,182,0.3);
}
.sb-link-icon {
  width: 34px; height: 34px;
  border-radius: 9px;
  background: rgba(255,255,255,0.06);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: all .2s;
}
.sb-link:hover .sb-link-icon { background: rgba(255,255,255,0.1); }
.sb-link.router-link-active .sb-link-icon {
  background: linear-gradient(135deg, #2E75B6, #1B3A6B);
  color: #fff;
}
.sb-badge {
  margin-left: auto;
  background: #ef4444;
  color: #fff;
  font-size: .62rem; font-weight: 700;
  padding: .15rem .45rem;
  border-radius: 50px;
  min-width: 18px;
  text-align: center;
}

/* CTA */
.sb-cta { padding: 1rem .875rem .5rem; }
.sb-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;
  width: 100%;
  padding: .75rem;
  background: linear-gradient(135deg, #2E75B6, #1B3A6B);
  color: #fff;
  border-radius: 12px;
  text-decoration: none;
  font-size: .875rem;
  font-weight: 700;
  transition: all .2s;
  box-shadow: 0 4px 14px rgba(46,117,182,0.35);
}
.sb-cta-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(46,117,182,0.45); color: #fff; }

/* Footer */
.sb-footer { padding: .75rem .875rem 1.25rem; border-top: 1px solid rgba(255,255,255,0.06); margin-top: .5rem; }
.sb-logout {
  display: flex;
  align-items: center;
  gap: .7rem;
  width: 100%;
  padding: .7rem .875rem;
  border-radius: 12px;
  border: 1px solid rgba(239,68,68,0.2);
  background: rgba(239,68,68,0.07);
  color: rgba(239,68,68,0.7);
  font-size: .875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s;
}
.sb-logout:hover { background: rgba(239,68,68,0.15); color: #fca5a5; border-color: rgba(239,68,68,0.35); }

/* Overlay */
.sb-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 199; backdrop-filter: blur(2px); }
.sb-overlay.show { display: block; }

/* ════════════════════════════
   MAIN
════════════════════════════ */
.main-wrapper {
  flex: 1;
  margin-left: 270px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Topbar */
.topbar {
  background: #fff;
  padding: .75rem 1.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 1px 0 rgba(0,0,0,0.06);
  position: sticky;
  top: 0;
  z-index: 50;
  height: 64px;
}
.tb-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #374151;
  padding: .3rem;
  border-radius: 8px;
}
.tb-toggle:hover { background: #f3f4f6; }

.tb-breadcrumb { display: flex; align-items: center; gap: .5rem; flex: 1; }
.tb-breadcrumb-home { font-size: .8rem; color: #9ca3af; font-weight: 600; }
.tb-breadcrumb-sep  { color: #d1d5db; font-size: .9rem; }
.tb-breadcrumb-current { font-size: .9rem; font-weight: 700; color: #0f2347; }

.tb-right { display: flex; align-items: center; gap: .875rem; }

/* Search */
.tb-search {
  display: flex;
  align-items: center;
  gap: .5rem;
  background: #f9fafb;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  padding: .45rem .85rem;
  transition: all .2s;
}
.tb-search:focus-within { border-color: #2E75B6; background: #fff; }
.tb-search svg { color: #9ca3af; flex-shrink: 0; }
.tb-search input {
  border: none; background: none; outline: none;
  font-size: .85rem; color: #374151; width: 160px;
}
.tb-search input::placeholder { color: #9ca3af; }

/* Icon btn */
.tb-icon-btn {
  position: relative;
  width: 38px; height: 38px;
  border-radius: 10px;
  background: #f9fafb;
  border: 1.5px solid #e5e7eb;
  display: flex; align-items: center; justify-content: center;
  color: #374151;
  text-decoration: none;
  transition: all .2s;
}
.tb-icon-btn:hover { background: #f3f4f6; border-color: #d1d5db; color: #0f2347; }
.tb-notif-dot {
  position: absolute;
  top: 6px; right: 6px;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #ef4444;
  border: 2px solid #fff;
}

/* Avatar */
.tb-avatar {
  display: flex;
  align-items: center;
  gap: .625rem;
  text-decoration: none;
  padding: .35rem .75rem .35rem .35rem;
  border-radius: 12px;
  border: 1.5px solid #e5e7eb;
  background: #f9fafb;
  transition: all .2s;
}
.tb-avatar:hover { background: #f3f4f6; border-color: #d1d5db; }
.tb-avatar img {
  width: 32px; height: 32px;
  border-radius: 50%;
  object-fit: cover;
}
.tb-avatar-name { font-size: .8rem; font-weight: 600; color: #0f2347; line-height: 1.2; }
.tb-avatar-role { font-size: .68rem; color: #9ca3af; }

/* Content */
.main-content {
  flex: 1;
  padding: 1.75rem;
  max-width: 1200px;
  width: 100%;
}

/* ════════════════════════════
   RESPONSIVE
════════════════════════════ */
@media (max-width: 1024px) {
  .tb-search { display: none; }
}
@media (max-width: 768px) {
  .sidebar { transform: translateX(-100%); }
  .sidebar.open { transform: translateX(0); }
  .main-wrapper { margin-left: 0; }
  .tb-toggle { display: flex; }
  .tb-avatar-info { display: none; }
  .main-content { padding: 1rem; }
}
</style>