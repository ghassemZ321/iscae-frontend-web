<template>
  <div class="detail-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <button class="btn-back" @click="router.back()">← Retour</button>
      <div class="flex-grow-1">
        <h4 class="page-title">Détail de la réclamation</h4>
        <p class="page-subtitle">Réf: <strong>{{ rec.reference }}</strong></p>
      </div>
      <span class="statut-badge" :class="badgeClass(rec.statut)">
        {{ rec.statut }}
      </span>
    </div>

    <div class="row g-4">

      <!-- GAUCHE -->
      <div class="col-lg-7">

        <!-- Infos principales -->
        <div class="detail-card mb-4">
          <div class="detail-card-header">
            <div class="header-icon blue">📋</div>
            <h6>Informations</h6>
          </div>
          <div class="detail-card-body">
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Matière</span>
                <span class="info-value">{{ rec.matiere }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Type de note</span>
                <span class="info-value">{{ rec.typeNote }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Note actuelle</span>
                <span class="info-value text-danger fw-bold">{{ rec.noteActuelle }}/20</span>
              </div>
              <div class="info-item">
                <span class="info-label">Note réclamée</span>
                <span class="info-value text-primary fw-bold">{{ rec.noteReclamee }}/20</span>
              </div>
              <div v-if="rec.noteCorrigee" class="info-item">
                <span class="info-label">Note corrigée</span>
                <span class="info-value text-success fw-bold">{{ rec.noteCorrigee }}/20 ✅</span>
              </div>
              <div class="info-item">
                <span class="info-label">Date soumission</span>
                <span class="info-value">{{ rec.date }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Justification -->
        <div class="detail-card mb-4">
          <div class="detail-card-header">
            <div class="header-icon orange">📝</div>
            <h6>Justification</h6>
          </div>
          <div class="detail-card-body">
            <p class="justification-text">{{ rec.justification }}</p>
          </div>
        </div>

        <!-- Réponse Admin -->
        <div v-if="rec.reponseAdmin" class="detail-card reponse-card">
          <div class="detail-card-header">
            <div class="header-icon green">💬</div>
            <h6>Réponse de l'administration</h6>
          </div>
          <div class="detail-card-body">
            <p class="justification-text">{{ rec.reponseAdmin }}</p>
          </div>
        </div>

      </div>

      <!-- DROITE -->
      <div class="col-lg-5">

        <!-- Actions si Soumise -->
        <div v-if="rec.statut === 'Soumise'" class="detail-card mb-4">
          <div class="detail-card-header">
            <div class="header-icon purple">⚙️</div>
            <h6>Actions disponibles</h6>
          </div>
          <div class="detail-card-body">
            <div class="actions-btns">
              <button class="action-btn edit">
                ✏️ Modifier
              </button>
              <button class="action-btn delete" @click="showModal = true">
                🗑️ Supprimer
              </button>
            </div>
            <p class="text-muted small mt-2 mb-0">
              ⚠️ Modification possible uniquement si statut = Soumise
            </p>
          </div>
        </div>

        <!-- Timeline -->
        <div class="detail-card">
          <div class="detail-card-header">
            <div class="header-icon blue">🕓</div>
            <h6>Historique</h6>
          </div>
          <div class="detail-card-body">
            <div class="timeline">
              <div
                v-for="(h, i) in rec.historique"
                :key="i"
                class="timeline-item"
              >
                <div class="timeline-left">
                  <div class="timeline-dot" :class="dotClass(h.statut)"></div>
                  <div v-if="i < rec.historique.length - 1" class="timeline-line"></div>
                </div>
                <div class="timeline-content">
                  <div class="timeline-statut" :class="textClass(h.statut)">{{ h.statut }}</div>
                  <div class="timeline-date">{{ h.date }}</div>
                  <div v-if="h.commentaire" class="timeline-comment">{{ h.commentaire }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- MODAL SUPPRESSION -->
    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-box">
        <div class="modal-icon">🗑️</div>
        <h5>Confirmer la suppression</h5>
        <p>Cette action est <strong>irréversible</strong>. Êtes-vous sûr ?</p>
        <div class="modal-actions">
          <button class="btn-outline-modern" @click="showModal = false">Annuler</button>
          <button class="btn-danger-modern" @click="supprimer">Supprimer</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router    = useRouter()
const showModal = ref(false)

const rec = ref({
  id: 1,
  reference:    'REC-2025-00001',
  matiere:      'Algorithmique',
  typeNote:     'Examen',
  noteActuelle: 8,
  noteReclamee: 12,
  noteCorrigee: null,
  statut:       'Soumise',
  date:         '01/04/2025 10:30',
  justification: 'Ma note de 8/20 ne correspond pas à ma copie. J\'ai répondu correctement à toutes les questions de la partie 2.',
  reponseAdmin:  null,
  historique: [
    { statut:'Soumise', date:'01/04/2025 10:30', commentaire:'Réclamation soumise par l\'étudiant' },
  ]
})

function badgeClass(s) {
  return { 'Soumise':'badge-blue','Reçue':'badge-yellow','En cours':'badge-orange','Résolue':'badge-green','Rejetée':'badge-red' }[s]||'badge-gray'
}
function dotClass(s) {
  return { 'Soumise':'dot-blue','Reçue':'dot-yellow','En cours':'dot-orange','Résolue':'dot-green','Rejetée':'dot-red' }[s]||'dot-gray'
}
function textClass(s) {
  return { 'Soumise':'text-primary','Reçue':'text-warning','En cours':'text-warning','Résolue':'text-success','Rejetée':'text-danger' }[s]||''
}

function supprimer() {
  showModal.value = false
  router.push('/reclamations')
}
</script>

<style scoped>
.page-header { display:flex; align-items:center; gap:1rem; flex-wrap:wrap; }
.btn-back {
  padding:.45rem .9rem; border:1.5px solid #e5e7eb;
  background:white; border-radius:10px; font-size:.85rem;
  font-weight:600; cursor:pointer; color:#6b7280; transition:all .2s; white-space:nowrap;
}
.btn-back:hover { border-color:#2E75B6; color:#2E75B6; }
.page-title   { font-size:1.4rem; font-weight:700; color:#0f2347; margin:0; }
.page-subtitle{ color:#6b7280; font-size:.85rem; margin:.2rem 0 0; }

/* ── DETAIL CARD ── */
.detail-card {
  background:white; border-radius:16px;
  box-shadow:0 2px 16px rgba(0,0,0,0.07); overflow:hidden;
}
.reponse-card { border-left:4px solid #22c55e; }
.detail-card-header {
  display:flex; align-items:center; gap:.75rem;
  padding:.9rem 1.25rem; border-bottom:1px solid #f0f0f0;
}
.detail-card-header h6 { margin:0; font-weight:700; font-size:.92rem; color:#0f2347; }
.header-icon {
  width:32px; height:32px; border-radius:8px;
  display:flex; align-items:center; justify-content:center; font-size:1rem;
}
.header-icon.blue   { background:linear-gradient(135deg,#1B3A6B,#2E75B6); }
.header-icon.orange { background:linear-gradient(135deg,#f59e0b,#ef4444); }
.header-icon.green  { background:linear-gradient(135deg,#166534,#22c55e); }
.header-icon.purple { background:linear-gradient(135deg,#4f46e5,#818cf8); }
.detail-card-body { padding:1.25rem; }

/* ── INFO GRID ── */
.info-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:.75rem; }
.info-item { display:flex; flex-direction:column; gap:.2rem; }
.info-label { font-size:.7rem; text-transform:uppercase; letter-spacing:.4px; color:#9ca3af; font-weight:600; }
.info-value {
  background:#f9fafb; border:1px solid #e5e7eb;
  border-radius:8px; padding:.45rem .75rem;
  font-size:.88rem; color:#1a1a1a; font-weight:500;
}
.justification-text { color:#374151; font-size:.9rem; line-height:1.6; margin:0; }

/* ── ACTIONS ── */
.actions-btns { display:flex; gap:.75rem; }
.action-btn {
  flex:1; padding:.6rem; border-radius:10px; font-size:.85rem;
  font-weight:600; cursor:pointer; border:none; transition:all .2s;
}
.action-btn.edit   { background:#dbeafe; color:#1d4ed8; }
.action-btn.edit:hover { background:#bfdbfe; }
.action-btn.delete { background:#fee2e2; color:#991b1b; }
.action-btn.delete:hover { background:#fecaca; }

/* ── TIMELINE ── */
.timeline { display:flex; flex-direction:column; }
.timeline-item { display:flex; gap:.75rem; }
.timeline-left { display:flex; flex-direction:column; align-items:center; }
.timeline-dot {
  width:14px; height:14px; border-radius:50%; flex-shrink:0;
  border:2px solid white; box-shadow:0 0 0 2px currentColor;
}
.dot-blue   { background:#2E75B6; color:#2E75B6; }
.dot-yellow { background:#f59e0b; color:#f59e0b; }
.dot-orange { background:#f97316; color:#f97316; }
.dot-green  { background:#22c55e; color:#22c55e; }
.dot-red    { background:#ef4444; color:#ef4444; }
.dot-gray   { background:#9ca3af; color:#9ca3af; }
.timeline-line { width:2px; flex:1; background:#e5e7eb; min-height:20px; margin:4px 0; }
.timeline-content { padding-bottom:1rem; }
.timeline-statut  { font-weight:700; font-size:.88rem; }
.timeline-date    { font-size:.75rem; color:#9ca3af; }
.timeline-comment { font-size:.78rem; color:#6b7280; margin-top:.2rem; }

/* ── BADGES ── */
.statut-badge { padding:.35rem .9rem; border-radius:50px; font-size:.8rem; font-weight:700; white-space:nowrap; }
.badge-blue   { background:#dbeafe; color:#1d4ed8; }
.badge-yellow { background:#fef3c7; color:#92400e; }
.badge-orange { background:#ffedd5; color:#c2410c; }
.badge-green  { background:#dcfce7; color:#166534; }
.badge-red    { background:#fee2e2; color:#991b1b; }
.badge-gray   { background:#f3f4f6; color:#6b7280; }

/* ── MODAL ── */
.modal-overlay {
  position:fixed; inset:0; background:rgba(0,0,0,0.5);
  display:flex; align-items:center; justify-content:center; z-index:1000;
}
.modal-box {
  background:white; border-radius:20px; padding:2rem;
  max-width:380px; width:90%; text-align:center;
  box-shadow:0 20px 60px rgba(0,0,0,0.2);
}
.modal-icon { font-size:2.5rem; margin-bottom:1rem; }
.modal-box h5 { font-weight:700; color:#0f2347; margin-bottom:.5rem; }
.modal-box p  { color:#6b7280; font-size:.9rem; margin-bottom:1.5rem; }
.modal-actions { display:flex; gap:.75rem; justify-content:center; }
.btn-outline-modern {
  padding:.6rem 1.2rem; border:1.5px solid #e5e7eb;
  background:white; border-radius:10px; font-size:.88rem;
  font-weight:600; color:#6b7280; cursor:pointer; transition:all .2s;
}
.btn-outline-modern:hover { border-color:#6b7280; }
.btn-danger-modern {
  padding:.6rem 1.2rem; background:#ef4444;
  border:none; border-radius:10px; font-size:.88rem;
  font-weight:600; color:white; cursor:pointer; transition:all .2s;
}
.btn-danger-modern:hover { background:#dc2626; }
</style>