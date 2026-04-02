<template>
  <div class="auth-page">

    <!-- Left Panel -->
    <div class="auth-left">
      <div class="auth-brand">
        <img src="/logo-iscae.png" alt="ISCAE" class="auth-logo" />
        <h1 class="auth-brand-title">ISCAE</h1>
        <p class="auth-brand-sub">Institut Supérieur de Commerce<br>et d'Administration des Entreprises</p>
      </div>
      <div class="auth-steps-info">
        <div class="auth-step-item active">
          <div class="auth-step-num">1</div>
          <div>
            <div class="auth-step-title">Vérification d'identité</div>
            <div class="auth-step-desc">Email, NNI et Matricule</div>
          </div>
        </div>
        <div class="auth-step-connector"></div>
        <div class="auth-step-item">
          <div class="auth-step-num muted">2</div>
          <div>
            <div class="auth-step-title muted">Code OTP</div>
            <div class="auth-step-desc">Vérification par email</div>
          </div>
        </div>
        <div class="auth-step-connector"></div>
        <div class="auth-step-item">
          <div class="auth-step-num muted">3</div>
          <div>
            <div class="auth-step-title muted">Mot de passe</div>
            <div class="auth-step-desc">Sécurisation du compte</div>
          </div>
        </div>
      </div>
      <div class="auth-circles">
        <div class="ac ac1"></div>
        <div class="ac ac2"></div>
        <div class="ac ac3"></div>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="auth-right">
      <div class="auth-box">

        <div class="auth-box-header">
          <div class="auth-box-icon">🔍</div>
          <h2 class="auth-box-title">Vérification d'identité</h2>
          <p class="auth-box-sub">Étape 1 sur 3 — Entrez vos informations universitaires</p>
        </div>

        <div class="auth-progress">
          <div class="auth-progress-bar" style="width:33%"></div>
        </div>

        <div v-if="erreur" class="auth-alert danger">⚠️ {{ erreur }}</div>

        <form @submit.prevent="verifier">

          <div class="auth-field">
            <label>Email universitaire</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </span>
              <input v-model="email" type="email" placeholder="prenom.nom@iscae.mr" required />
            </div>
          </div>

          <div class="auth-field">
            <label>NNI</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-9 3h-2V5h2v2zm-2 2h2v8H9V9zm4-2h2v10h-2V7z"/>
                </svg>
              </span>
              <input v-model="nni" type="text" placeholder="Ex: 7201234567" required />
            </div>
          </div>

          <div class="auth-field">
            <label>Matricule</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
                </svg>
              </span>
              <input v-model="matricule" type="text" placeholder="Ex: 2021001" required />
            </div>
          </div>

          <button type="submit" class="auth-btn" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Vérification...' : 'Vérifier mon identité →' }}
          </button>

        </form>

        <div class="auth-footer-link">
          <router-link to="/login">← Retour à la connexion</router-link>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router    = useRouter()
const email     = ref('')
const nni       = ref('')
const matricule = ref('')
const erreur    = ref('')
const loading   = ref(false)

async function verifier() {
  erreur.value  = ''
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 800))
    if (email.value && nni.value && matricule.value) {
      sessionStorage.setItem('otp_email', email.value)
      sessionStorage.setItem('otp_matricule', matricule.value)
      router.push('/otp')
    } else {
      erreur.value = 'Veuillez remplir tous les champs.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.auth-page { min-height: 100vh; display: flex; font-family: 'Segoe UI', system-ui, sans-serif; }

/* LEFT */
.auth-left {
  width: 42%;
  background: linear-gradient(160deg, #060e1f 0%, #0a1628 40%, #0f2347 100%);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 3rem 2.5rem;
  position: relative; overflow: hidden;
}
.auth-brand { text-align: center; position: relative; z-index: 2; margin-bottom: 3rem; }
.auth-logo  { width: 90px; height: 90px; object-fit: contain; margin-bottom: 1rem; filter: drop-shadow(0 4px 16px rgba(0,0,0,0.5)); }
.auth-brand-title { font-size: 2.5rem; font-weight: 800; color: #fff; letter-spacing: 3px; margin-bottom: .4rem; }
.auth-brand-sub   { color: rgba(255,255,255,0.45); font-size: .85rem; line-height: 1.7; }

.auth-steps-info { width: 100%; position: relative; z-index: 2; }
.auth-step-item  { display: flex; align-items: flex-start; gap: .875rem; }
.auth-step-num {
  width: 32px; height: 32px; border-radius: 50%;
  background: linear-gradient(135deg, #2E75B6, #1B3A6B);
  color: #fff; font-weight: 700; font-size: .85rem;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; box-shadow: 0 4px 12px rgba(46,117,182,0.4);
}
.auth-step-num.muted { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.3); box-shadow: none; }
.auth-step-title { font-size: .88rem; font-weight: 600; color: #fff; }
.auth-step-title.muted { color: rgba(255,255,255,0.3); }
.auth-step-desc  { font-size: .72rem; color: rgba(255,255,255,0.35); margin-top: .15rem; }
.auth-step-connector {
  width: 2px; height: 28px; background: rgba(255,255,255,0.08);
  margin: .3rem 0 .3rem 15px;
}

.auth-circles { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.ac { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.03); }
.ac1 { width: 350px; height: 350px; top: -120px; right: -120px; }
.ac2 { width: 250px; height: 250px; bottom: -80px; left: -80px; }
.ac3 { width: 180px; height: 180px; top: 55%; left: 55%; transform: translate(-50%,-50%); }

/* RIGHT */
.auth-right {
  width: 58%;
  background: #f0f4f8;
  display: flex; align-items: center; justify-content: center;
  padding: 2rem;
}
.auth-box {
  background: #fff; border-radius: 24px;
  padding: 2.5rem; width: 100%; max-width: 460px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.08);
}
.auth-box-header { text-align: center; margin-bottom: 1.5rem; }
.auth-box-icon   { font-size: 2.2rem; margin-bottom: .75rem; }
.auth-box-title  { font-size: 1.5rem; font-weight: 700; color: #0a1628; margin-bottom: .35rem; }
.auth-box-sub    { color: #6b7280; font-size: .85rem; }

.auth-progress {
  height: 4px; background: #f3f4f6; border-radius: 50px;
  margin-bottom: 1.75rem; overflow: hidden;
}
.auth-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #1B3A6B, #2E75B6);
  border-radius: 50px; transition: width .4s;
}

.auth-alert {
  padding: .7rem 1rem; border-radius: 10px;
  font-size: .85rem; margin-bottom: 1.25rem;
}
.auth-alert.danger { background: #fee2e2; color: #991b1b; }

.auth-field { margin-bottom: 1.1rem; }
.auth-field label {
  display: block; font-size: .75rem; font-weight: 700;
  color: #374151; text-transform: uppercase; letter-spacing: .5px; margin-bottom: .4rem;
}
.auth-input-wrap { position: relative; display: flex; align-items: center; }
.auth-input-icon {
  position: absolute; left: .9rem;
  color: #9ca3af; display: flex; align-items: center; pointer-events: none;
}
.auth-input-wrap input {
  width: 100%; padding: .72rem .9rem .72rem 2.75rem;
  border: 1.5px solid #e5e7eb; border-radius: 12px;
  font-size: .9rem; outline: none; transition: all .2s;
  background: #fafafa; color: #1a1a1a;
}
.auth-input-wrap input:focus {
  border-color: #2E75B6; background: #fff;
  box-shadow: 0 0 0 3px rgba(46,117,182,0.1);
}

.auth-btn {
  width: 100%; padding: .85rem;
  background: linear-gradient(135deg, #0a1628, #2E75B6);
  color: #fff; border: none; border-radius: 12px;
  font-size: .95rem; font-weight: 700; cursor: pointer;
  transition: all .2s; margin-top: .5rem;
  display: flex; align-items: center; justify-content: center; gap: .5rem;
}
.auth-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(10,22,40,0.3); }
.auth-btn:disabled { opacity: .6; cursor: not-allowed; }

.auth-footer-link { text-align: center; margin-top: 1.25rem; font-size: .85rem; }
.auth-footer-link a { color: #2E75B6; text-decoration: none; font-weight: 500; }
.auth-footer-link a:hover { text-decoration: underline; }

@media (max-width: 768px) {
  .auth-left { display: none; }
  .auth-right { width: 100%; }
}
</style>