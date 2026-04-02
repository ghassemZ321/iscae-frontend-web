<template>
  <div class="profil-page">

    <!-- HERO BANNER -->
    <div class="hero-banner mb-0">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="avatar-wrapper">
          <img :src="photoUrl" alt="photo" class="avatar-img" />
          <label for="inputPhoto" class="avatar-edit-btn" title="Changer la photo">
            <svg width="14" height="14" fill="white" viewBox="0 0 24 24">
              <path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.84 1.83 3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75L3 17.25z"/>
            </svg>
          </label>
          <input id="inputPhoto" type="file" accept="image/*" class="d-none" @change="changerPhoto" />
        </div>
        <div class="hero-info">
          <h3 class="hero-name">{{ etudiant.nomComplet }}</h3>
          <p class="hero-email">{{ etudiant.email }}</p>
          <div class="hero-badges">
            <span class="badge-pill blue">{{ etudiant.filiere }}</span>
            <span class="badge-pill gray">{{ etudiant.niveau }}</span>
            <span class="badge-pill green">{{ etudiant.annee }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- STATS BAR -->
    <div class="stats-bar">
      <div class="stat-item">
        <span class="stat-value text-primary">{{ etudiant.matricule }}</span>
        <span class="stat-label">Matricule</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value text-success">3</span>
        <span class="stat-label">Résolues</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value text-warning">1</span>
        <span class="stat-label">En cours</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value text-primary">2</span>
        <span class="stat-label">Soumises</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <div class="row g-4 mt-1">

      <!-- Informations -->
      <div class="col-lg-7">
        <div class="modern-card">
          <div class="modern-card-header">
            <div class="header-icon blue">
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
            </div>
            <h6 class="modern-card-title">Informations personnelles</h6>
          </div>
          <div class="modern-card-body">
            <div class="row g-3">

              <div class="col-md-6">
                <div class="info-field">
                  <label>Nom complet</label>
                  <div class="info-value">{{ etudiant.nomComplet }}</div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="info-field">
                  <label>Email universitaire</label>
                  <div class="info-value">{{ etudiant.email }}</div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="info-field">
                  <label>Matricule</label>
                  <div class="info-value">{{ etudiant.matricule }}</div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="info-field">
                  <label>NNI</label>
                  <div class="info-value">{{ etudiant.nni }}</div>
                </div>
              </div>

              <div class="col-md-4">
                <div class="info-field">
                  <label>Filière</label>
                  <div class="info-value">{{ etudiant.filiere }}</div>
                </div>
              </div>

              <div class="col-md-4">
                <div class="info-field">
                  <label>Niveau</label>
                  <div class="info-value">{{ etudiant.niveau }}</div>
                </div>
              </div>

              <div class="col-md-4">
                <div class="info-field">
                  <label>Année</label>
                  <div class="info-value">{{ etudiant.annee }}</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <!-- Mot de passe + Déconnexion -->
      <div class="col-lg-5">

        <!-- Changer mot de passe -->
        <div class="modern-card mb-4">
          <div class="modern-card-header">
            <div class="header-icon orange">
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM12 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/>
              </svg>
            </div>
            <h6 class="modern-card-title">Sécurité</h6>
          </div>
          <div class="modern-card-body">

            <div v-if="succesMotDePasse" class="modern-alert success">
              ✅ Mot de passe modifié avec succès !
            </div>
            <div v-if="erreurMotDePasse" class="modern-alert danger">
              ⚠️ {{ erreurMotDePasse }}
            </div>

            <form @submit.prevent="changerMotDePasse">

              <div class="modern-input-group mb-3">
                <label>Ancien mot de passe</label>
                <input v-model="mdp.ancien" type="password" placeholder="••••••••" required />
              </div>

              <div class="modern-input-group mb-2">
                <label>Nouveau mot de passe</label>
                <input v-model="mdp.nouveau" type="password" placeholder="••••••••" required />
              </div>

              <!-- Règles -->
              <div class="regles-mdp mb-3">
                <span :class="regles.longueur  ? 'regle ok' : 'regle'">{{ regles.longueur  ? '✅' : '○' }} 8 caractères</span>
                <span :class="regles.majuscule ? 'regle ok' : 'regle'">{{ regles.majuscule ? '✅' : '○' }} Majuscule</span>
                <span :class="regles.chiffre   ? 'regle ok' : 'regle'">{{ regles.chiffre   ? '✅' : '○' }} Chiffre</span>
              </div>

              <div class="modern-input-group mb-4">
                <label>Confirmer</label>
                <input
                  v-model="mdp.confirmation"
                  type="password"
                  placeholder="••••••••"
                  :class="mdp.confirmation && mdp.nouveau !== mdp.confirmation ? 'input-error' : ''"
                  required
                />
                <span v-if="mdp.confirmation && mdp.nouveau !== mdp.confirmation" class="error-msg">
                  Les mots de passe ne correspondent pas
                </span>
              </div>

              <button type="submit" class="btn-modern primary w-100" :disabled="!mdpValide || loadingMdp">
                <span v-if="loadingMdp" class="spinner-border spinner-border-sm me-1"></span>
                Enregistrer
              </button>

            </form>
          </div>
        </div>

        <!-- Déconnexion -->
        <button class="btn-modern danger w-100" @click="deconnecter">
           Se déconnecter
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const router    = useRouter()
const authStore = useAuthStore()

const photoUrl = ref('https://ui-avatars.com/api/?name=Ahmed+Mohamed&background=1B3A6B&color=fff&size=200&bold=true')

function changerPhoto(e) {
  const f = e.target.files[0]
  if (f) photoUrl.value = URL.createObjectURL(f)
}

const etudiant = ref({
  nomComplet: 'Ahmed Ould Mohamed',
  email:      'ahmed.mohamed@iscae.mr',
  matricule:  '2021001',
  nni:        '7201234567',
  filiere:    'Informatique',
  niveau:     'L2',
  annee:      '2024-2025',
})

const mdp              = ref({ ancien: '', nouveau: '', confirmation: '' })
const loadingMdp       = ref(false)
const succesMotDePasse = ref(false)
const erreurMotDePasse = ref('')

const regles = computed(() => ({
  longueur:  mdp.value.nouveau.length >= 8,
  majuscule: /[A-Z]/.test(mdp.value.nouveau),
  chiffre:   /[0-9]/.test(mdp.value.nouveau),
}))

const mdpValide = computed(() =>
  regles.value.longueur &&
  regles.value.majuscule &&
  regles.value.chiffre &&
  mdp.value.nouveau === mdp.value.confirmation
)

async function changerMotDePasse() {
  erreurMotDePasse.value = ''
  succesMotDePasse.value = false
  loadingMdp.value = true
  try {
    await new Promise(r => setTimeout(r, 800))
    succesMotDePasse.value = true
    mdp.value = { ancien: '', nouveau: '', confirmation: '' }
  } finally {
    loadingMdp.value = false
  }
}

function deconnecter() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.profil-page { padding-bottom: 2rem; }

/* ── HERO ── */
.hero-banner {
  background: linear-gradient(135deg, #1B3A6B 0%, #2E75B6 60%, #4A9FE0 100%);
  border-radius: 20px;
  padding: 2.5rem 2rem;
  position: relative;
  overflow: hidden;
}
.hero-banner::before {
  content: '';
  position: absolute;
  top: -60px; right: -60px;
  width: 220px; height: 220px;
  background: rgba(255,255,255,0.07);
  border-radius: 50%;
}
.hero-banner::after {
  content: '';
  position: absolute;
  bottom: -40px; left: -40px;
  width: 160px; height: 160px;
  background: rgba(255,255,255,0.05);
  border-radius: 50%;
}
.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}
.avatar-img {
  width: 100px; height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255,255,255,0.4);
}
.avatar-edit-btn {
  position: absolute;
  bottom: 4px; right: 4px;
  width: 28px; height: 28px;
  background: #2E75B6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid white;
  transition: background .2s;
}
.avatar-edit-btn:hover { background: #1B3A6B; }
.hero-name {
  color: white;
  font-weight: 700;
  font-size: 1.4rem;
  margin-bottom: .2rem;
}
.hero-email {
  color: rgba(255,255,255,0.75);
  font-size: .875rem;
  margin-bottom: .6rem;
}
.hero-badges { display: flex; gap: .5rem; flex-wrap: wrap; }
.badge-pill {
  padding: .3rem .8rem;
  border-radius: 50px;
  font-size: .75rem;
  font-weight: 600;
}
.badge-pill.blue  { background: rgba(255,255,255,0.2); color: white; }
.badge-pill.gray  { background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.85); }
.badge-pill.green { background: rgba(34,197,94,0.3); color: #86efac; }

/* ── STATS BAR ── */
.stats-bar {
  background: white;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: .5rem;
}
.stat-item { text-align: center; }
.stat-value { display: block; font-size: 1.25rem; font-weight: 700; }
.stat-label { font-size: .72rem; color: #888; text-transform: uppercase; letter-spacing: .5px; }
.stat-divider { width: 1px; height: 36px; background: #e5e7eb; }

/* ── MODERN CARD ── */
.modern-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
  overflow: hidden;
}
.modern-card-header {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #f0f0f0;
}
.header-icon {
  width: 36px; height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.header-icon.blue   { background: linear-gradient(135deg,#1B3A6B,#2E75B6); }
.header-icon.orange { background: linear-gradient(135deg,#f59e0b,#ef4444); }
.modern-card-title { font-weight: 600; margin: 0; font-size: .95rem; color: #1a1a1a; }
.modern-card-body { padding: 1.25rem; }

/* ── INFO FIELD ── */
.info-field label {
  display: block;
  font-size: .72rem;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: #9ca3af;
  margin-bottom: .3rem;
  font-weight: 600;
}
.info-value {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: .55rem .9rem;
  font-size: .9rem;
  color: #1a1a1a;
  font-weight: 500;
}

/* ── MODERN INPUT ── */
.modern-input-group label {
  display: block;
  font-size: .78rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: .35rem;
}
.modern-input-group input {
  width: 100%;
  padding: .6rem .9rem;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  font-size: .9rem;
  outline: none;
  transition: border .2s;
  background: #fafafa;
}
.modern-input-group input:focus { border-color: #2E75B6; background: white; }
.modern-input-group input.input-error { border-color: #ef4444; }
.error-msg { font-size: .75rem; color: #ef4444; margin-top: .25rem; display: block; }

/* ── REGLES ── */
.regles-mdp { display: flex; gap: .5rem; flex-wrap: wrap; }
.regle {
  font-size: .72rem;
  color: #9ca3af;
  background: #f3f4f6;
  padding: .2rem .6rem;
  border-radius: 50px;
}
.regle.ok { color: #16a34a; background: #dcfce7; }

/* ── ALERTS ── */
.modern-alert {
  padding: .65rem 1rem;
  border-radius: 10px;
  font-size: .85rem;
  margin-bottom: 1rem;
}
.modern-alert.success { background: #dcfce7; color: #166534; }
.modern-alert.danger  { background: #fee2e2; color: #991b1b; }

/* ── BUTTONS ── */
.btn-modern {
  padding: .65rem 1.25rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: .9rem;
  border: none;
  cursor: pointer;
  transition: all .2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .4rem;
}
.btn-modern.primary {
  background: linear-gradient(135deg, #1B3A6B, #2E75B6);
  color: white;
}
.btn-modern.primary:hover:not(:disabled) { opacity: .9; transform: translateY(-1px); }
.btn-modern.primary:disabled { opacity: .5; cursor: not-allowed; }
.btn-modern.danger {
  background: white;
  color: #ef4444;
  border: 1.5px solid #ef4444;
}
.btn-modern.danger:hover { background: #fef2f2; }
.btn-modern.w-100 { width: 100%; }
</style>