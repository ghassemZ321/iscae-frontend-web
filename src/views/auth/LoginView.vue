<template>
  <div class="login-page">

    <!-- Left Panel -->
    <div class="login-left">
      <div class="brand">
        <img src="/logo-iscae.png" alt="ISCAE Logo" class="brand-logo" />
        <h1 class="brand-title">ISCAE</h1>
        <p class="brand-sub">Institut Supérieur de Commerce<br>et d'Administration des Entreprises</p>
      </div>
      <div class="decorative-circles">
        <div class="circle c1"></div>
        <div class="circle c2"></div>
        <div class="circle c3"></div>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="login-right">
      <div class="login-box">

        <div class="login-header">
          <h2 class="login-title">Bienvenue 👋</h2>
          <p class="login-subtitle">Connectez-vous à votre espace réclamations</p>
        </div>

        <div v-if="erreur" class="modern-alert danger mb-4">
          ⚠️ {{ erreur }}
        </div>

        <form @submit.prevent="login">

          <div class="modern-input-group mb-3">
            <label>Matricule</label>
            <div class="input-with-icon">
              <span class="input-icon">🎓</span>
              <input v-model="matricule" type="text" placeholder="Ex: 2021001" required />
            </div>
          </div>

          <div class="modern-input-group mb-4">
            <label>Mot de passe</label>
            <div class="input-with-icon">
              <span class="input-icon">🔒</span>
              <input
                v-model="motDePasse"
                :type="showMdp ? 'text' : 'password'"
                placeholder="••••••••"
                required
              />
              <span class="input-icon-right" @click="showMdp = !showMdp" style="cursor:pointer;">
                {{ showMdp ? '🙈' : '👁️' }}
              </span>
            </div>
          </div>

          <button type="submit" class="btn-login" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Connexion...' : 'Se connecter' }}
          </button>

        </form>

        <div class="login-footer">
          <router-link to="/verify-identity">
            Première connexion ? <strong>Vérifier mon compte →</strong>
          </router-link>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router     = useRouter()
const matricule  = ref('')
const motDePasse = ref('')
const erreur     = ref('')
const loading    = ref(false)
const showMdp    = ref(false)

async function login() {
  erreur.value  = ''
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 800))
    if (matricule.value === 'admin' && motDePasse.value === 'admin') {
      localStorage.setItem('token', 'fake-token-admin')
      localStorage.setItem('role', 'admin')
      router.push('/admin/dashboard')
    } else if (matricule.value === '2021001' && motDePasse.value === '123456') {
      localStorage.setItem('token', 'fake-token-etudiant')
      localStorage.setItem('role', 'etudiant')
      router.push('/accueil')
    } else {
      erreur.value = 'Matricule ou mot de passe incorrect.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
* { box-sizing: border-box; }

.login-page {
  min-height: 100vh;
  display: flex;
}

/* ── LEFT ── */
.login-left {
  width: 45%;
  background: linear-gradient(145deg, #0f2347 0%, #1B3A6B 50%, #2E75B6 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  position: relative;
  overflow: hidden;
}
.brand { text-align: center; position: relative; z-index: 2; }
.brand-logo {
  width: 130px;
  height: 130px;
  object-fit: contain;
  margin-bottom: 1.2rem;
  filter: drop-shadow(0 4px 16px rgba(0,0,0,0.4));
}
.brand-title {
  font-size: 3rem;
  font-weight: 800;
  color: white;
  letter-spacing: 3px;
  margin-bottom: .5rem;
}
.brand-sub {
  color: rgba(255,255,255,0.65);
  font-size: .95rem;
  line-height: 1.7;
}
.decorative-circles { position: absolute; inset: 0; z-index: 1; }
.circle { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.05); }
.c1 { width: 300px; height: 300px; top: -100px; right: -100px; }
.c2 { width: 200px; height: 200px; bottom: -60px; left: -60px; }
.c3 { width: 150px; height: 150px; top: 50%; left: 50%; transform: translate(-50%,-50%); background: rgba(255,255,255,0.03); }

/* ── RIGHT ── */
.login-right {
  width: 55%;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}
.login-box {
  background: white;
  border-radius: 24px;
  padding: 2.5rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.08);
}
.login-header { margin-bottom: 2rem; }
.login-title { font-size: 1.75rem; font-weight: 700; color: #0f2347; margin-bottom: .3rem; }
.login-subtitle { color: #6b7280; font-size: .9rem; }

/* ── INPUT ── */
.modern-input-group label {
  display: block;
  font-size: .78rem;
  font-weight: 700;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: .5px;
  margin-bottom: .4rem;
}
.input-with-icon { position: relative; display: flex; align-items: center; }
.input-icon { position: absolute; left: .85rem; font-size: 1rem; pointer-events: none; }
.input-icon-right { position: absolute; right: .85rem; font-size: 1rem; }
.input-with-icon input {
  width: 100%;
  padding: .7rem .9rem .7rem 2.6rem;
  border: 1.5px solid #e5e7eb;
  border-radius: 12px;
  font-size: .92rem;
  outline: none;
  transition: all .2s;
  background: #fafafa;
  color: #1a1a1a;
}
.input-with-icon input:focus {
  border-color: #2E75B6;
  background: white;
  box-shadow: 0 0 0 3px rgba(46,117,182,0.1);
}

/* ── BUTTON ── */
.btn-login {
  width: 100%;
  padding: .85rem;
  background: linear-gradient(135deg, #1B3A6B, #2E75B6);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all .2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;
}
.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(27,58,107,0.35);
}
.btn-login:disabled { opacity: .6; cursor: not-allowed; }

/* ── FOOTER ── */
.login-footer { text-align: center; margin-top: 1.5rem; font-size: .85rem; color: #6b7280; }
.login-footer a { color: #2E75B6; text-decoration: none; }
.login-footer a:hover { text-decoration: underline; }

/* ── ALERT ── */
.modern-alert { padding: .7rem 1rem; border-radius: 10px; font-size: .85rem; }
.modern-alert.danger { background: #fee2e2; color: #991b1b; }

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .login-left { display: none; }
  .login-right { width: 100%; }
}
</style>