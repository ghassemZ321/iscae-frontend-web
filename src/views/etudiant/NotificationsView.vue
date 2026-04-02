<template>
  <div class="notifs-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <div>
        <h4 class="page-title">🔔 Notifications</h4>
        <p class="page-subtitle">{{ nonLues }} non lue(s)</p>
      </div>
      <button
        v-if="nonLues > 0"
        class="btn-outline"
        @click="toutMarquerLu"
      >
        ✓ Tout marquer comme lu
      </button>
    </div>

    <!-- VIDE -->
    <div v-if="notifications.length === 0" class="empty-state">
      <div class="empty-icon">🔕</div>
      <h6>Aucune notification</h6>
      <p>Vous serez notifié à chaque changement de statut.</p>
    </div>

    <!-- LISTE -->
    <div v-else class="notif-list">
      <div
        v-for="n in notifications"
        :key="n.id"
        class="notif-card"
        :class="!n.lu ? 'unread' : ''"
        @click="voirReclamation(n)"
      >
        <div class="notif-left">
          <div class="notif-emoji-wrap" :class="n.type">
            {{ n.icone }}
          </div>
        </div>

        <div class="notif-content">
          <div class="notif-titre">{{ n.titre }}</div>
          <div class="notif-message">{{ n.message }}</div>
          <div class="notif-date">{{ n.date }}</div>
        </div>

        <div class="notif-right">
          <span v-if="!n.lu" class="unread-dot"></span>
          <span class="notif-arrow">→</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const notifications = ref([
  {
    id: 1, icone: '🟠', type: 'orange',
    titre:   'Réclamation en cours',
    message: 'Votre réclamation REC-2025-00001 est passée à En cours.',
    date:    '02/04/2025 à 09:15',
    lu: false, reclamationId: 1,
  },
  {
    id: 2, icone: '🟢', type: 'green',
    titre:   'Réclamation résolue ✅',
    message: 'Votre réclamation REC-2025-00003 a été résolue. Note corrigée: 11/20.',
    date:    '25/03/2025 à 14:30',
    lu: false, reclamationId: 3,
  },
  {
    id: 3, icone: '🔵', type: 'blue',
    titre:   'Réclamation soumise',
    message: 'Votre réclamation REC-2025-00001 a bien été enregistrée.',
    date:    '01/04/2025 à 10:30',
    lu: true, reclamationId: 1,
  },
  {
    id: 4, icone: '🔴', type: 'red',
    titre:   'Réclamation rejetée',
    message: 'Votre réclamation REC-2025-00002 a été rejetée. Consultez le motif.',
    date:    '18/03/2025 à 11:00',
    lu: true, reclamationId: 2,
  },
])

const nonLues = computed(() => notifications.value.filter(n => !n.lu).length)

function voirReclamation(n) {
  n.lu = true
  router.push(`/reclamations/${n.reclamationId}`)
}

function toutMarquerLu() {
  notifications.value.forEach(n => n.lu = true)
}
</script>

<style scoped>
.page-header {
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 1rem;
}
.page-title   { font-size: 1.5rem; font-weight: 700; color: #0f2347; margin: 0; }
.page-subtitle{ color: #6b7280; font-size: .85rem; margin: .2rem 0 0; }

.btn-outline {
  padding: .55rem 1.1rem;
  border: 1.5px solid #2E75B6; color: #2E75B6;
  background: white; border-radius: 12px;
  font-size: .85rem; font-weight: 600; cursor: pointer;
  transition: all .2s;
}
.btn-outline:hover { background: #2E75B6; color: white; }

/* ── EMPTY ── */
.empty-state {
  text-align: center; padding: 4rem 2rem;
  background: white; border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
}
.empty-icon { font-size: 3rem; margin-bottom: 1rem; }
.empty-state h6 { font-weight: 700; color: #0f2347; margin-bottom: .5rem; }
.empty-state p  { color: #6b7280; font-size: .9rem; }

/* ── LIST ── */
.notif-list { display: flex; flex-direction: column; gap: .6rem; }

.notif-card {
  background: white; border-radius: 14px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  display: flex; align-items: center; gap: 1rem;
  padding: 1rem 1.25rem; cursor: pointer;
  transition: all .2s; border: 1.5px solid transparent;
}
.notif-card:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(0,0,0,0.09); }
.notif-card.unread { border-color: #dbeafe; background: #f8fbff; }

/* ── EMOJI WRAP ── */
.notif-emoji-wrap {
  width: 44px; height: 44px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.3rem; flex-shrink: 0;
}
.notif-emoji-wrap.blue   { background: #dbeafe; }
.notif-emoji-wrap.green  { background: #dcfce7; }
.notif-emoji-wrap.orange { background: #ffedd5; }
.notif-emoji-wrap.red    { background: #fee2e2; }

/* ── CONTENT ── */
.notif-content { flex: 1; min-width: 0; }
.notif-titre   { font-weight: 700; font-size: .9rem; color: #0f2347; margin-bottom: .2rem; }
.notif-message { font-size: .82rem; color: #6b7280; margin-bottom: .2rem;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.notif-date    { font-size: .72rem; color: #9ca3af; }

/* ── RIGHT ── */
.notif-right { display: flex; flex-direction: column; align-items: center; gap: .4rem; flex-shrink: 0; }
.unread-dot  { width: 8px; height: 8px; border-radius: 50%; background: #2E75B6; }
.notif-arrow { font-size: .85rem; color: #9ca3af; }
</style>