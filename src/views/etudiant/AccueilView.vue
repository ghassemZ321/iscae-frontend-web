<template>
  <div class="accueil-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <div>
        <h4 class="page-title">Bonjour, {{ etudiant.prenom }} 👋</h4>
        <p class="page-subtitle">{{ dateAujourdhui }} — Espace réclamations ISCAE</p>
      </div>
      <router-link to="/reclamations/new" class="btn-new">
        + Nouvelle réclamation
      </router-link>
    </div>

    <!-- STATS CARDS -->
    <div class="stats-grid mb-4">

      <div class="stat-card blue">
        <div class="stat-icon">📨</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.soumises }}</div>
          <div class="stat-label">Soumises</div>
        </div>
        <div class="stat-bg-icon">📨</div>
      </div>

      <div class="stat-card orange">
        <div class="stat-icon">⏳</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.enCours }}</div>
          <div class="stat-label">En cours</div>
        </div>
        <div class="stat-bg-icon">⏳</div>
      </div>

      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.resolues }}</div>
          <div class="stat-label">Résolues</div>
        </div>
        <div class="stat-bg-icon">✅</div>
      </div>

      <div class="stat-card red">
        <div class="stat-icon">❌</div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.rejetees }}</div>
          <div class="stat-label">Rejetées</div>
        </div>
        <div class="stat-bg-icon">❌</div>
      </div>

    </div>

    <!-- QUICK ACTIONS -->
    <div class="row g-3 mb-4">

      <div class="col-md-6">
        <div class="action-card primary">
          <div class="action-emoji">📝</div>
          <div class="action-content">
            <h6>Nouvelle réclamation</h6>
            <p>Contester une note de devoir, examen ou rattrapage</p>
            <router-link to="/reclamations/new" class="action-btn white">
              Soumettre →
            </router-link>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="action-card light">
          <div class="action-emoji">📋</div>
          <div class="action-content">
            <h6 class="text-dark">Mes réclamations</h6>
            <p class="text-muted">Suivre l'état de vos réclamations en cours</p>
            <router-link to="/reclamations" class="action-btn primary">
              Voir tout →
            </router-link>
          </div>
        </div>
      </div>

    </div>

    <!-- DERNIÈRE NOTIFICATION -->
    <div class="modern-card">
      <div class="modern-card-header">
        <div class="header-icon blue">🔔</div>
        <h6 class="modern-card-title">Dernière notification</h6>
        <router-link to="/notifications" class="ms-auto small text-primary text-decoration-none">
          Voir tout →
        </router-link>
      </div>
      <div class="modern-card-body">
        <div v-if="derniereNotif" class="notif-item">
          <span class="notif-dot"></span>
          <div>
            <div class="fw-semibold small">{{ derniereNotif.titre }}</div>
            <div class="text-muted small">{{ derniereNotif.message }}</div>
            <div class="text-muted" style="font-size:11px;">{{ derniereNotif.date }}</div>
          </div>
        </div>
        <p v-else class="text-muted small mb-0">Aucune notification pour le moment.</p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const etudiant = ref({ prenom: 'Ahmed' })

const stats = ref({ soumises: 2, enCours: 1, resolues: 3, rejetees: 0 })

const derniereNotif = ref({
  titre:   'Réclamation en cours',
  message: 'Votre réclamation REC-2025-00001 est passée à En cours.',
  date:    '02/04/2025 09:15',
})

const dateAujourdhui = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
})
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.page-title { font-size: 1.5rem; font-weight: 700; color: #0f2347; margin: 0; }
.page-subtitle { color: #6b7280; font-size: .85rem; margin: .2rem 0 0; text-transform: capitalize; }

.btn-new {
  padding: .6rem 1.2rem;
  background: linear-gradient(135deg, #1B3A6B, #2E75B6);
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-size: .88rem;
  transition: all .2s;
}
.btn-new:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(27,58,107,0.3); color: white; }

/* ── STATS ── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
@media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }

.stat-card {
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
}
.stat-card.blue   { background: linear-gradient(135deg, #1B3A6B, #2E75B6); }
.stat-card.orange { background: linear-gradient(135deg, #c2410c, #f97316); }
.stat-card.green  { background: linear-gradient(135deg, #166534, #22c55e); }
.stat-card.red    { background: linear-gradient(135deg, #991b1b, #ef4444); }

.stat-icon { font-size: 1.8rem; position: relative; z-index: 1; }
.stat-info { position: relative; z-index: 1; }
.stat-value { font-size: 1.8rem; font-weight: 800; color: white; line-height: 1; }
.stat-label { font-size: .75rem; color: rgba(255,255,255,0.8); font-weight: 500; margin-top: .2rem; }
.stat-bg-icon {
  position: absolute;
  right: -10px; bottom: -10px;
  font-size: 4rem;
  opacity: .1;
}

/* ── ACTION CARDS ── */
.action-card {
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  height: 100%;
}
.action-card.primary { background: linear-gradient(135deg, #1B3A6B, #2E75B6); }
.action-card.light   { background: white; border: 1.5px solid #e5e7eb; }
.action-emoji { font-size: 2.5rem; flex-shrink: 0; }
.action-content h6 { font-weight: 700; margin-bottom: .3rem; color: white; font-size: .95rem; }
.action-card.light .action-content h6 { color: #0f2347; }
.action-content p  { font-size: .8rem; color: rgba(255,255,255,0.75); margin-bottom: .8rem; }
.action-card.light .action-content p { color: #6b7280; }

.action-btn {
  display: inline-block;
  padding: .4rem .9rem;
  border-radius: 8px;
  font-size: .82rem;
  font-weight: 600;
  text-decoration: none;
  transition: all .2s;
}
.action-btn.white   { background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.3); }
.action-btn.white:hover { background: rgba(255,255,255,0.3); }
.action-btn.primary { background: linear-gradient(135deg,#1B3A6B,#2E75B6); color: white; }
.action-btn.primary:hover { opacity: .9; }

/* ── MODERN CARD ── */
.modern-card { background: white; border-radius: 16px; box-shadow: 0 2px 16px rgba(0,0,0,0.07); overflow: hidden; }
.modern-card-header {
  display: flex; align-items: center; gap: .75rem;
  padding: 1rem 1.25rem; border-bottom: 1px solid #f0f0f0;
}
.header-icon {
  width: 32px; height: 32px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; font-size: 1rem;
}
.header-icon.blue { background: linear-gradient(135deg,#1B3A6B,#2E75B6); }
.modern-card-title { font-weight: 600; margin: 0; font-size: .95rem; color: #1a1a1a; }
.modern-card-body { padding: 1.25rem; }

/* ── NOTIF ── */
.notif-item { display: flex; align-items: flex-start; gap: .75rem; }
.notif-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #2E75B6; margin-top: .35rem; flex-shrink: 0;
}
</style>