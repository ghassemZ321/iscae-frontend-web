<template>
  <div class="dashboard-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <div>
        <h4 class="page-title">Dashboard</h4>
        <p class="page-subtitle">{{ dateAujourdhui }} — Vue d'ensemble des réclamations</p>
      </div>
      <router-link to="/admin/reclamations" class="btn-primary">
        Voir toutes les réclamations →
      </router-link>
    </div>

    <!-- KPI CARDS -->
    <div class="kpi-grid mb-4">

      <div class="kpi-card">
        <div class="kpi-icon blue">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value">{{ stats.total }}</div>
          <div class="kpi-label">Total réclamations</div>
          <div class="kpi-trend up">↑ +12 ce mois</div>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-icon orange">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value text-orange">{{ stats.enAttente }}</div>
          <div class="kpi-label">En attente</div>
          <div class="kpi-trend warn">⚠ À traiter</div>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-icon yellow">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value text-yellow">{{ stats.enCours }}</div>
          <div class="kpi-label">En cours</div>
          <div class="kpi-trend">En traitement</div>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-icon green">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value text-green">{{ stats.resolues }}</div>
          <div class="kpi-label">Résolues</div>
          <div class="kpi-trend up">↑ Taux: {{ tauxResolution }}%</div>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-icon red">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value text-red">{{ stats.rejetees }}</div>
          <div class="kpi-label">Rejetées</div>
          <div class="kpi-trend down">↓ Taux: {{ tauxRejet }}%</div>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-icon purple">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
          </svg>
        </div>
        <div class="kpi-info">
          <div class="kpi-value text-purple">{{ stats.tempsMoyen }}j</div>
          <div class="kpi-label">Délai moyen</div>
          <div class="kpi-trend">Temps de traitement</div>
        </div>
      </div>

    </div>

    <!-- CHARTS ROW -->
    <div class="row g-4 mb-4">

      <!-- Réclamations par type de note -->
      <div class="col-lg-4">
        <div class="chart-card">
          <div class="chart-header">
            <h6 class="chart-title">Par type de note</h6>
          </div>
          <div class="chart-body">
            <div v-for="item in parTypeNote" :key="item.label" class="bar-item">
              <div class="bar-label">{{ item.label }}</div>
              <div class="bar-track">
                <div class="bar-fill" :style="{ width: item.pct+'%', background: item.color }"></div>
              </div>
              <div class="bar-value">{{ item.count }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Réclamations par filière -->
      <div class="col-lg-4">
        <div class="chart-card">
          <div class="chart-header">
            <h6 class="chart-title">Par filière</h6>
          </div>
          <div class="chart-body">
            <div v-for="item in parFiliere" :key="item.label" class="bar-item">
              <div class="bar-label">{{ item.label }}</div>
              <div class="bar-track">
                <div class="bar-fill" :style="{ width: item.pct+'%', background: item.color }"></div>
              </div>
              <div class="bar-value">{{ item.count }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Évolution mensuelle -->
      <div class="col-lg-4">
        <div class="chart-card">
          <div class="chart-header">
            <h6 class="chart-title">Évolution mensuelle</h6>
          </div>
          <div class="chart-body">
            <div class="monthly-chart">
              <div
                v-for="m in mensuel"
                :key="m.mois"
                class="monthly-bar-wrap"
              >
                <div class="monthly-bar-track">
                  <div
                    class="monthly-bar-fill"
                    :style="{ height: (m.count/maxMensuel*100)+'%' }"
                  ></div>
                </div>
                <div class="monthly-label">{{ m.mois }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- DERNIÈRES RÉCLAMATIONS -->
    <div class="chart-card">
      <div class="chart-header">
        <h6 class="chart-title">🕐 Dernières réclamations</h6>
        <router-link to="/admin/reclamations" class="chart-link">Voir tout →</router-link>
      </div>
      <div class="table-wrap">
        <table class="modern-table">
          <thead>
            <tr>
              <th>Référence</th>
              <th>Étudiant</th>
              <th>Matière</th>
              <th>Type</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="rec in dernieres" :key="rec.id">
              <td><span class="ref-tag">{{ rec.reference }}</span></td>
              <td class="fw-semibold">{{ rec.etudiant }}</td>
              <td>{{ rec.matiere }}</td>
              <td>{{ rec.type }}</td>
              <td><span class="statut-pill" :class="badgeClass(rec.statut)">{{ rec.statut }}</span></td>
              <td class="text-muted small">{{ rec.date }}</td>
              <td>
                <router-link :to="`/admin/reclamations/${rec.id}`" class="action-link">
                  Traiter →
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const stats = ref({
  total:      142,
  enAttente:  23,
  enCours:    18,
  resolues:   87,
  rejetees:   14,
  tempsMoyen: 3,
})

const tauxResolution = computed(() => Math.round(stats.value.resolues / stats.value.total * 100))
const tauxRejet      = computed(() => Math.round(stats.value.rejetees / stats.value.total * 100))

const parTypeNote = ref([
  { label:'Examen',     count:64, pct:75, color:'#2E75B6' },
  { label:'Devoir',     count:54, pct:55, color:'#f59e0b' },
  { label:'Rattrapage', count:24, pct:25, color:'#22c55e' },
])

const parFiliere = ref([
  { label:'Informatique',   count:48, pct:85, color:'#6366f1' },
  { label:'Développement',  count:38, pct:65, color:'#2E75B6' },
  { label:'Comptabilité',   count:32, pct:55, color:'#f59e0b' },
  { label:'GRH',            count:24, pct:40, color:'#22c55e' },
])

const mensuel = ref([
  { mois:'Oct', count:18 },
  { mois:'Nov', count:24 },
  { mois:'Déc', count:12 },
  { mois:'Jan', count:32 },
  { mois:'Fév', count:28 },
  { mois:'Mar', count:35 },
  { mois:'Avr', count:23 },
])
const maxMensuel = computed(() => Math.max(...mensuel.value.map(m => m.count)))

const dernieres = ref([
  { id:1, reference:'REC-2025-00142', etudiant:'Ahmed Mohamed',  matiere:'Algorithmique',   type:'Examen',     statut:'Soumise',  date:'02/04/2025' },
  { id:2, reference:'REC-2025-00141', etudiant:'Fatima Mint Ali',matiere:'Base de données', type:'Devoir',     statut:'En cours', date:'01/04/2025' },
  { id:3, reference:'REC-2025-00140', etudiant:'Omar Ould Said', matiere:'Réseaux',         type:'Rattrapage', statut:'Résolue',  date:'31/03/2025' },
  { id:4, reference:'REC-2025-00139', etudiant:'Mariem Bint Sid',matiere:'Comptabilité',    type:'Examen',     statut:'Rejetée',  date:'30/03/2025' },
  { id:5, reference:'REC-2025-00138', etudiant:'Cheikh Ould Med',matiere:'Mathématiques',   type:'Devoir',     statut:'Reçue',    date:'29/03/2025' },
])

const dateAujourdhui = new Date().toLocaleDateString('fr-FR', {
  weekday:'long', year:'numeric', month:'long', day:'numeric'
})

function badgeClass(s) {
  return {
    'Soumise': 'pill-blue', 'Reçue': 'pill-yellow',
    'En cours':'pill-orange','Résolue':'pill-green','Rejetée':'pill-red',
  }[s] || 'pill-gray'
}
</script>

<style scoped>
*, *::before, *::after { box-sizing: border-box; }

.page-header {
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 1rem;
}
.page-title   { font-size: 1.5rem; font-weight: 700; color: #0a1628; margin: 0; }
.page-subtitle{ color: #6b7280; font-size: .85rem; margin: .2rem 0 0; text-transform: capitalize; }

.btn-primary {
  padding: .6rem 1.2rem;
  background: linear-gradient(135deg, #0a1628, #2E75B6);
  color: white; border-radius: 12px; text-decoration: none;
  font-weight: 600; font-size: .88rem; transition: all .2s;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(10,22,40,0.3); color: white; }

/* ── KPI ── */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1rem;
}
@media (max-width: 1200px) { .kpi-grid { grid-template-columns: repeat(3,1fr); } }
@media (max-width: 768px)  { .kpi-grid { grid-template-columns: repeat(2,1fr); } }

.kpi-card {
  background: #fff; border-radius: 16px;
  padding: 1.25rem; display: flex; align-items: center; gap: .875rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06); transition: all .2s;
}
.kpi-card:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.1); }

.kpi-icon {
  width: 44px; height: 44px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; color: #fff;
}
.kpi-icon.blue   { background: linear-gradient(135deg,#1B3A6B,#2E75B6); }
.kpi-icon.orange { background: linear-gradient(135deg,#c2410c,#f97316); }
.kpi-icon.yellow { background: linear-gradient(135deg,#92400e,#f59e0b); }
.kpi-icon.green  { background: linear-gradient(135deg,#166534,#22c55e); }
.kpi-icon.red    { background: linear-gradient(135deg,#991b1b,#ef4444); }
.kpi-icon.purple { background: linear-gradient(135deg,#4c1d95,#8b5cf6); }

.kpi-value  { font-size: 1.5rem; font-weight: 800; color: #0a1628; line-height: 1; }
.kpi-label  { font-size: .72rem; color: #9ca3af; margin-top: .2rem; font-weight: 500; }
.kpi-trend  { font-size: .68rem; color: #9ca3af; margin-top: .2rem; }
.kpi-trend.up   { color: #16a34a; }
.kpi-trend.down { color: #ef4444; }
.kpi-trend.warn { color: #f59e0b; }

.text-orange { color: #f97316; }
.text-yellow { color: #f59e0b; }
.text-green  { color: #22c55e; }
.text-red    { color: #ef4444; }
.text-purple { color: #8b5cf6; }

/* ── CHART CARD ── */
.chart-card {
  background: #fff; border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06); overflow: hidden;
}
.chart-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1rem 1.25rem; border-bottom: 1px solid #f3f4f6;
}
.chart-title { font-weight: 700; font-size: .95rem; color: #0a1628; margin: 0; }
.chart-link  { font-size: .82rem; color: #2E75B6; text-decoration: none; font-weight: 600; }
.chart-body  { padding: 1.25rem; }

/* ── BARS ── */
.bar-item {
  display: flex; align-items: center; gap: .75rem; margin-bottom: .875rem;
}
.bar-item:last-child { margin-bottom: 0; }
.bar-label { font-size: .8rem; color: #374151; font-weight: 500; width: 90px; flex-shrink: 0; }
.bar-track { flex: 1; height: 8px; background: #f3f4f6; border-radius: 50px; overflow: hidden; }
.bar-fill  { height: 100%; border-radius: 50px; transition: width .6s ease; }
.bar-value { font-size: .8rem; font-weight: 700; color: #374151; width: 28px; text-align: right; flex-shrink: 0; }

/* ── MONTHLY ── */
.monthly-chart {
  display: flex; align-items: flex-end; gap: .5rem;
  height: 120px; padding-bottom: 1.5rem; position: relative;
}
.monthly-bar-wrap  { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; }
.monthly-bar-track { flex: 1; width: 100%; display: flex; align-items: flex-end; }
.monthly-bar-fill  {
  width: 100%; border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg,#2E75B6,#1B3A6B);
  transition: height .5s ease; min-height: 4px;
}
.monthly-label { font-size: .65rem; color: #9ca3af; margin-top: .3rem; font-weight: 600; }

/* ── TABLE ── */
.table-wrap { overflow-x: auto; }
.modern-table {
  width: 100%; border-collapse: collapse; font-size: .85rem;
}
.modern-table th {
  padding: .75rem 1rem; text-align: left;
  font-size: .72rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .4px; color: #9ca3af;
  border-bottom: 1px solid #f3f4f6; background: #fafafa;
}
.modern-table td {
  padding: .875rem 1rem; border-bottom: 1px solid #f9fafb;
  color: #374151;
}
.modern-table tr:last-child td { border-bottom: none; }
.modern-table tbody tr:hover   { background: #f8fafc; }

.ref-tag {
  font-size: .75rem; font-weight: 700; font-family: monospace;
  background: #f3f4f6; color: #374151;
  padding: .2rem .6rem; border-radius: 6px;
}
.fw-semibold { font-weight: 600; }
.text-muted  { color: #9ca3af !important; }

.statut-pill {
  padding: .25rem .75rem; border-radius: 50px;
  font-size: .72rem; font-weight: 700; white-space: nowrap;
}
.pill-blue   { background: #dbeafe; color: #1d4ed8; }
.pill-yellow { background: #fef3c7; color: #92400e; }
.pill-orange { background: #ffedd5; color: #c2410c; }
.pill-green  { background: #dcfce7; color: #166534; }
.pill-red    { background: #fee2e2; color: #991b1b; }
.pill-gray   { background: #f3f4f6; color: #6b7280; }

.action-link {
  font-size: .8rem; font-weight: 600; color: #2E75B6;
  text-decoration: none; transition: all .2s;
}
.action-link:hover { color: #1B3A6B; text-decoration: underline; }
</style>