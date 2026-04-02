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
          <div class="sb-logo-sub">Administration</div>
        </div>
      </div>

      <!-- Admin Card -->
      <div class="sb-user-card">
        <div class="sb-user-avatar">
          <span>A</span>
          <div class="sb-user-online"></div>
        </div>
        <div class="sb-user-info">
          <div class="sb-user-name">Administrateur</div>
          <div class="sb-user-meta">
            <span class="sb-tag admin">Admin</span>
            <span class="sb-tag">Scolarité</span>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <div class="sb-nav-label">NAVIGATION</div>
      <nav class="sb-nav">

        <router-link to="/admin/dashboard" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
          </div>
          <span>Dashboard</span>
        </router-link>

        <router-link to="/admin/reclamations" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <span>Réclamations</span>
          <div class="sb-badge">{{ reclamationsEnAttente }}</div>
        </router-link>

        <router-link to="/admin/etudiants" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </div>
          <span>Étudiants</span>
        </router-link>

        <router-link to="/admin/notes" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </div>
          <span>Gestion des Notes</span>
        </router-link>

        <router-link to="/admin/profil" class="sb-link" @click="sidebarOpen=false">
          <div class="sb-link-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <span>Mon Profil</span>
        </router-link>

      </nav>

      <!-- Stats rapides -->
      <div class="sb-quick-stats">
        <div class="sb-stat">
          <div class="sb-stat-value text-warning">{{ reclamationsEnAttente }}</div>
          <div class="sb-stat-label">En attente</div>
        </div>
        <div class="sb-stat-divider"></div>
        <div class="sb-stat">
          <div class="sb-stat-value text-success">87</div>
          <div class="sb-stat-label">Résolues</div>
        </div>
        <div class="sb-stat-divider"></div>
        <div class="sb-stat">
          <div class="sb-stat-value text-info">142</div>
          <div class="sb-stat-label">Total</div>
        </div>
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

        <div class="tb-breadcrumb">
          <span class="tb-breadcrumb-home">Admin</span>
          <span class="tb-breadcrumb-sep">/</span>
          <span class="tb-breadcrumb-current">{{ pageTitle }}</span>
        </div>

        <div class="tb-right">

          <!-- Notifications -->
          <div class="tb-notif-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <span v-if="reclamationsEnAttente > 0" class="tb-notif-dot"></span>
          </div>

          <!-- Admin avatar -->
          <router-link to="/admin/profil" class="tb-avatar">
            <div class="tb-avatar-img">A</div>
            <div class="tb-avatar-info">
              <div class="tb-avatar-name">Administrateur</div>
              <div class="tb-avatar-role">Admin · Scolarité</div>
            </div>
          </router-link>

        </div>
      </header>

      <!-- Content -->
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

const router    = useRouter()
const route     = useRoute()
const authStore = useAuthStore()
const sidebarOpen = ref(false)
const reclamationsEnAttente = ref(5)

const pageTitles = {
  '/admin/dashboard':    'Dashboard',
  '/admin/reclamations': 'Réclamations',
  '/admin/etudiants':    'Étudiants',
  '/admin/notes':        'Gestion des Notes',
  '/admin/profil':       'Mon Profil',
}
const pageTitle = computed(() => pageTitles[route.path] || 'Administration')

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

/* ════ SIDEBAR ════ */
.sidebar {
  width: 270px;
  background: linear-gradient(180deg, #0a1628 0%, #0f2347 60%, #0a1628 100%);
  display: flex; flex-direction: column;
  position: fixed; inset: 0 auto 0 0;
  z-index: 200; transition: transform .3s cubic-bezier(.4,0,.2,1);
  overflow-y: auto;
}

.sb-logo {
  display: flex; align-items: center; gap: .875rem;
  padding: 1.5rem 1.25rem 1.25rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.sb-logo-circle {
  width: 44px; height: 44px; border-radius: 12px;
  background: rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1);
}
.sb-logo-circle img { width: 32px; height: 32px; object-fit: contain; }
.sb-logo-title { font-size: 1.05rem; font-weight: 800; color: #fff; letter-spacing: 1.5px; }
.sb-logo-sub   { font-size: .65rem; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: .8px; margin-top: 1px; }

.sb-user-card {
  margin: 1rem .875rem;
  background: linear-gradient(135deg, rgba(234,179,8,0.15), rgba(234,179,8,0.05));
  border: 1px solid rgba(234,179,8,0.2);
  border-radius: 14px; padding: .875rem 1rem;
  display: flex; align-items: center; gap: .75rem;
}
.sb-user-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; color: #fff; font-size: 1rem;
  flex-shrink: 0; position: relative;
}
.sb-user-online {
  position: absolute; bottom: 1px; right: 1px;
  width: 9px; height: 9px; border-radius: 50%;
  background: #22c55e; border: 2px solid #0a1628;
}
.sb-user-name { font-size: .85rem; font-weight: 600; color: #fff; }
.sb-user-meta { display: flex; gap: .35rem; margin-top: .3rem; }
.sb-tag {
  font-size: .65rem; font-weight: 600;
  background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.6);
  padding: .1rem .45rem; border-radius: 50px;
}
.sb-tag.admin { background: rgba(234,179,8,0.2); color: #fcd34d; }

.sb-nav-label {
  font-size: .62rem; font-weight: 700;
  color: rgba(255,255,255,0.25); letter-spacing: 1.2px;
  padding: .75rem 1.25rem .4rem;
}

.sb-nav {
  display: flex; flex-direction: column;
  gap: .2rem; padding: 0 .875rem; flex: 1;
}
.sb-link {
  display: flex; align-items: center; gap: .75rem;
  padding: .72rem .875rem; border-radius: 12px;
  text-decoration: none; color: rgba(255,255,255,0.5);
  font-size: .875rem; font-weight: 500;
  transition: all .2s; position: relative;
}
.sb-link:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.85); }
.sb-link.router-link-active {
  background: linear-gradient(135deg, rgba(234,179,8,0.2), rgba(234,179,8,0.08));
  color: #fcd34d; font-weight: 600;
  border: 1px solid rgba(234,179,8,0.2);
}
.sb-link-icon {
  width: 34px; height: 34px; border-radius: 9px;
  background: rgba(255,255,255,0.06);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: all .2s;
}
.sb-link:hover .sb-link-icon { background: rgba(255,255,255,0.1); }
.sb-link.router-link-active .sb-link-icon {
  background: linear-gradient(135deg, #d97706, #f59e0b); color: #fff;
}
.sb-badge {
  margin-left: auto; background: #ef4444; color: #fff;
  font-size: .62rem; font-weight: 700;
  padding: .15rem .45rem; border-radius: 50px;
  min-width: 18px; text-align: center;
}

/* Quick stats */
.sb-quick-stats {
  margin: .75rem .875rem;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: .875rem;
  display: flex; align-items: center; justify-content: space-around;
}
.sb-stat { text-align: center; }
.sb-stat-value { font-size: 1.1rem; font-weight: 800; }
.sb-stat-label { font-size: .62rem; color: rgba(255,255,255,0.3); margin-top: .1rem; text-transform: uppercase; }
.sb-stat-divider { width: 1px; height: 30px; background: rgba(255,255,255,0.08); }
.text-warning { color: #fcd34d; }
.text-success { color: #4ade80; }
.text-info    { color: #60a5fa; }

.sb-footer {
  padding: .75rem .875rem 1.25rem;
  border-top: 1px solid rgba(255,255,255,0.06); margin-top: .5rem;
}
.sb-logout {
  display: flex; align-items: center; gap: .7rem;
  width: 100%; padding: .7rem .875rem; border-radius: 12px;
  border: 1px solid rgba(239,68,68,0.2);
  background: rgba(239,68,68,0.07);
  color: rgba(239,68,68,0.7);
  font-size: .875rem; font-weight: 600; cursor: pointer; transition: all .2s;
}
.sb-logout:hover { background: rgba(239,68,68,0.15); color: #fca5a5; border-color: rgba(239,68,68,0.35); }

.sb-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 199; backdrop-filter: blur(2px); }
.sb-overlay.show { display: block; }

/* ════ MAIN ════ */
.main-wrapper {
  flex: 1; margin-left: 270px;
  display: flex; flex-direction: column; min-height: 100vh;
}

.topbar {
  background: #fff; padding: .75rem 1.75rem;
  display: flex; align-items: center; gap: 1rem;
  box-shadow: 0 1px 0 rgba(0,0,0,0.06);
  position: sticky; top: 0; z-index: 50; height: 64px;
}
.tb-toggle {
  display: none; background: none; border: none;
  cursor: pointer; color: #374151; padding: .3rem; border-radius: 8px;
}
.tb-toggle:hover { background: #f3f4f6; }

.tb-breadcrumb { display: flex; align-items: center; gap: .5rem; flex: 1; }
.tb-breadcrumb-home    { font-size: .8rem; color: #9ca3af; font-weight: 600; }
.tb-breadcrumb-sep     { color: #d1d5db; }
.tb-breadcrumb-current { font-size: .9rem; font-weight: 700; color: #0f2347; }

.tb-right { display: flex; align-items: center; gap: .875rem; }

.tb-notif-btn {
  position: relative; width: 38px; height: 38px; border-radius: 10px;
  background: #f9fafb; border: 1.5px solid #e5e7eb;
  display: flex; align-items: center; justify-content: center;
  color: #374151; cursor: pointer; transition: all .2s;
}
.tb-notif-btn:hover { background: #f3f4f6; }
.tb-notif-dot {
  position: absolute; top: 6px; right: 6px;
  width: 8px; height: 8px; border-radius: 50%;
  background: #ef4444; border: 2px solid #fff;
}

.tb-avatar {
  display: flex; align-items: center; gap: .625rem;
  text-decoration: none; padding: .35rem .75rem .35rem .35rem;
  border-radius: 12px; border: 1.5px solid #e5e7eb;
  background: #f9fafb; transition: all .2s;
}
.tb-avatar:hover { background: #f3f4f6; border-color: #d1d5db; }
.tb-avatar-img {
  width: 32px; height: 32px; border-radius: 50%;
  background: linear-gradient(135deg,#d97706,#f59e0b);
  color: #fff; font-weight: 700; font-size: .85rem;
  display: flex; align-items: center; justify-content: center;
}
.tb-avatar-name { font-size: .8rem; font-weight: 600; color: #0f2347; line-height: 1.2; }
.tb-avatar-role { font-size: .68rem; color: #9ca3af; }

.main-content {
  flex: 1; padding: 1.75rem;
  max-width: 1400px; width: 100%;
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