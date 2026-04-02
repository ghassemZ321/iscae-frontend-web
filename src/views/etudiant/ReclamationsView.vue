<template>
  <div class="reclamations-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <div>
        <h4 class="page-title">📋 Mes Réclamations</h4>
        <p class="page-subtitle">{{ reclamations.length }} réclamation(s) au total</p>
      </div>
      <router-link to="/reclamations/new" class="btn-new">
        + Nouvelle réclamation
      </router-link>
    </div>

    <!-- FILTRES -->
    <div class="filtres-bar mb-4">
      <button
        v-for="f in filtres"
        :key="f.valeur"
        class="filtre-btn"
        :class="filtreActif === f.valeur ? 'active' : ''"
        @click="filtreActif = f.valeur"
      >
        {{ f.label }}
        <span class="filtre-count">{{ compterParStatut(f.valeur) }}</span>
      </button>
    </div>

    <!-- LISTE VIDE -->
    <div v-if="reclamationsFiltrees.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <h6>Aucune réclamation trouvée</h6>
      <p>Vous n'avez pas encore de réclamation avec ce statut.</p>
      <router-link to="/reclamations/new" class="btn-new">
        Soumettre une réclamation
      </router-link>
    </div>

    <!-- LISTE -->
    <div v-else class="rec-list">
      <div
        v-for="rec in reclamationsFiltrees"
        :key="rec.id"
        class="rec-card"
        @click="voirDetail(rec.id)"
      >
        <!-- Left color bar -->
        <div class="rec-bar" :class="barClass(rec.statut)"></div>

        <div class="rec-content">
          <div class="rec-top">
            <div>
              <div class="rec-matiere">{{ rec.matiere }}</div>
              <div class="rec-ref">Réf: {{ rec.reference }}</div>
            </div>
            <span class="statut-badge" :class="badgeClass(rec.statut)">
              {{ rec.statut }}
            </span>
          </div>

          <div class="rec-middle">
            <div class="rec-info-item">
              <span class="rec-info-label">Type</span>
              <span class="rec-info-value">{{ rec.typeNote }}</span>
            </div>
            <div class="rec-info-item">
              <span class="rec-info-label">Note actuelle</span>
              <span class="rec-info-value text-danger fw-bold">{{ rec.noteActuelle }}/20</span>
            </div>
            <div class="rec-info-item">
              <span class="rec-info-label">Note réclamée</span>
              <span class="rec-info-value text-primary fw-bold">{{ rec.noteReclamee }}/20</span>
            </div>
          </div>

          <div class="rec-bottom">
            <span class="rec-date">🗓 {{ rec.date }}</span>
            <span class="rec-arrow">Voir détail →</span>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router      = useRouter()
const filtreActif = ref('tous')

const filtres = [
  { valeur: 'tous',     label: 'Tous' },
  { valeur: 'Soumise',  label: '🔵 Soumise' },
  { valeur: 'Reçue',    label: '🟡 Reçue' },
  { valeur: 'En cours', label: '🟠 En cours' },
  { valeur: 'Résolue',  label: '🟢 Résolue' },
  { valeur: 'Rejetée',  label: '🔴 Rejetée' },
]

const reclamations = ref([
  { id:1, reference:'REC-2025-00001', matiere:'Algorithmique',   typeNote:'Examen',     noteActuelle:8,  noteReclamee:12, statut:'Soumise',  date:'01/04/2025' },
  { id:2, reference:'REC-2025-00002', matiere:'Base de données', typeNote:'Devoir',     noteActuelle:10, noteReclamee:14, statut:'En cours', date:'28/03/2025' },
  { id:3, reference:'REC-2025-00003', matiere:'Réseaux',         typeNote:'Rattrapage', noteActuelle:9,  noteReclamee:11, statut:'Résolue',  date:'20/03/2025' },
])

const reclamationsFiltrees = computed(() =>
  filtreActif.value === 'tous'
    ? reclamations.value
    : reclamations.value.filter(r => r.statut === filtreActif.value)
)

function compterParStatut(valeur) {
  if (valeur === 'tous') return reclamations.value.length
  return reclamations.value.filter(r => r.statut === valeur).length
}

function badgeClass(statut) {
  return {
    'Soumise':  'badge-blue',
    'Reçue':    'badge-yellow',
    'En cours': 'badge-orange',
    'Résolue':  'badge-green',
    'Rejetée':  'badge-red',
  }[statut] || 'badge-gray'
}

function barClass(statut) {
  return {
    'Soumise':  'bar-blue',
    'Reçue':    'bar-yellow',
    'En cours': 'bar-orange',
    'Résolue':  'bar-green',
    'Rejetée':  'bar-red',
  }[statut] || 'bar-gray'
}

function voirDetail(id) {
  router.push(`/reclamations/${id}`)
}
</script>

<style scoped>
.page-header {
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 1rem;
}
.page-title   { font-size: 1.5rem; font-weight: 700; color: #0f2347; margin: 0; }
.page-subtitle{ color: #6b7280; font-size: .85rem; margin: .2rem 0 0; }

.btn-new {
  padding: .6rem 1.2rem;
  background: linear-gradient(135deg, #1B3A6B, #2E75B6);
  color: white; border-radius: 12px; text-decoration: none;
  font-weight: 600; font-size: .88rem; transition: all .2s;
}
.btn-new:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(27,58,107,0.3); color: white; }

/* ── FILTRES ── */
.filtres-bar { display: flex; gap: .5rem; flex-wrap: wrap; }
.filtre-btn {
  display: flex; align-items: center; gap: .4rem;
  padding: .45rem .9rem; border-radius: 50px;
  border: 1.5px solid #e5e7eb; background: white;
  font-size: .82rem; font-weight: 600; color: #6b7280;
  cursor: pointer; transition: all .2s;
}
.filtre-btn:hover { border-color: #2E75B6; color: #2E75B6; }
.filtre-btn.active { background: #1B3A6B; border-color: #1B3A6B; color: white; }
.filtre-count {
  background: rgba(0,0,0,0.1); padding: .1rem .4rem;
  border-radius: 50px; font-size: .72rem;
}
.filtre-btn.active .filtre-count { background: rgba(255,255,255,0.2); }

/* ── EMPTY STATE ── */
.empty-state {
  text-align: center; padding: 4rem 2rem;
  background: white; border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
}
.empty-icon { font-size: 3rem; margin-bottom: 1rem; }
.empty-state h6 { font-weight: 700; color: #0f2347; margin-bottom: .5rem; }
.empty-state p  { color: #6b7280; font-size: .9rem; margin-bottom: 1.5rem; }

/* ── REC LIST ── */
.rec-list { display: flex; flex-direction: column; gap: .75rem; }

.rec-card {
  background: white; border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  display: flex; overflow: hidden; cursor: pointer;
  transition: all .2s;
}
.rec-card:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.1); }

.rec-bar { width: 5px; flex-shrink: 0; }
.bar-blue   { background: #2E75B6; }
.bar-yellow { background: #f59e0b; }
.bar-orange { background: #f97316; }
.bar-green  { background: #22c55e; }
.bar-red    { background: #ef4444; }
.bar-gray   { background: #9ca3af; }

.rec-content { flex: 1; padding: 1.1rem 1.25rem; }

.rec-top {
  display: flex; justify-content: space-between;
  align-items: flex-start; margin-bottom: .75rem;
}
.rec-matiere { font-weight: 700; color: #0f2347; font-size: .95rem; }
.rec-ref     { font-size: .75rem; color: #9ca3af; margin-top: .1rem; }

.rec-middle {
  display: flex; gap: 1.5rem; flex-wrap: wrap;
  margin-bottom: .75rem;
}
.rec-info-item { display: flex; flex-direction: column; }
.rec-info-label{ font-size: .7rem; color: #9ca3af; text-transform: uppercase; letter-spacing: .4px; }
.rec-info-value{ font-size: .88rem; color: #1a1a1a; margin-top: .1rem; }

.rec-bottom {
  display: flex; justify-content: space-between; align-items: center;
}
.rec-date  { font-size: .78rem; color: #9ca3af; }
.rec-arrow { font-size: .78rem; color: #2E75B6; font-weight: 600; }

/* ── BADGES ── */
.statut-badge {
  padding: .3rem .8rem; border-radius: 50px;
  font-size: .75rem; font-weight: 700; white-space: nowrap;
}
.badge-blue   { background: #dbeafe; color: #1d4ed8; }
.badge-yellow { background: #fef3c7; color: #92400e; }
.badge-orange { background: #ffedd5; color: #c2410c; }
.badge-green  { background: #dcfce7; color: #166534; }
.badge-red    { background: #fee2e2; color: #991b1b; }
.badge-gray   { background: #f3f4f6; color: #6b7280; }
</style>