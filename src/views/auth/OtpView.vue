<template>
  <div class="auth-page">
    <div class="auth-left">
      <div class="auth-brand">
        <img src="/logo-iscae.png" alt="ISCAE" class="auth-logo" />
        <h1 class="auth-brand-title">ISCAE</h1>
        <p class="auth-brand-sub">Institut Supérieur de Commerce<br>et d'Administration des Entreprises</p>
      </div>
      <div class="auth-steps-info">
        <div class="auth-step-item done">
          <div class="auth-step-num done">✓</div>
          <div>
            <div class="auth-step-title">Vérification d'identité</div>
            <div class="auth-step-desc">Complétée ✓</div>
          </div>
        </div>
        <div class="auth-step-connector active"></div>
        <div class="auth-step-item active">
          <div class="auth-step-num">2</div>
          <div>
            <div class="auth-step-title">Code OTP</div>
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
        <div class="ac ac1"></div><div class="ac ac2"></div><div class="ac ac3"></div>
      </div>
    </div>

    <div class="auth-right">
      <div class="auth-box">
        <div class="auth-box-header">
          <div class="auth-box-icon">📧</div>
          <h2 class="auth-box-title">Code de vérification</h2>
          <p class="auth-box-sub">
            Code envoyé à <strong>{{ email }}</strong>
          </p>
        </div>

        <div class="auth-progress">
          <div class="auth-progress-bar" style="width:66%"></div>
        </div>

        <!-- Timer -->
        <div class="otp-timer-box" :class="tempsRestant < 60 ? 'urgent' : ''">
          <div class="otp-timer-icon">⏱</div>
          <div>
            <div class="otp-timer-value">{{ formatTemps(tempsRestant) }}</div>
            <div class="otp-timer-label">{{ tempsRestant > 0 ? 'Code valide' : 'Code expiré' }}</div>
          </div>
          <div class="otp-timer-ring">
            <svg viewBox="0 0 36 36" width="48" height="48">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="3"/>
              <circle cx="18" cy="18" r="15" fill="none"
                stroke="rgba(255,255,255,0.8)" stroke-width="3"
                stroke-dasharray="94.2"
                :stroke-dashoffset="94.2 - (94.2 * tempsRestant / 600)"
                stroke-linecap="round"
                transform="rotate(-90 18 18)"
                style="transition: stroke-dashoffset 1s linear;"
              />
            </svg>
          </div>
        </div>

        <div v-if="erreur" class="auth-alert danger">⚠️ {{ erreur }}</div>

        <form @submit.prevent="verifierOtp">
          <div class="auth-field">
            <label>Code OTP (6 chiffres)</label>
            <input
              v-model="code"
              type="text" maxlength="6"
              class="otp-input"
              placeholder="• • • • • •"
              required
              :disabled="tempsRestant === 0"
            />
          </div>

          <button type="submit" class="auth-btn" :disabled="loading || tempsRestant === 0 || code.length < 6">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Vérification...' : 'Vérifier le code →' }}
          </button>
        </form>

        <div class="otp-resend">
          <button :disabled="tempsRestant > 0" @click="renvoyerOtp">
            {{ tempsRestant > 0 ? `Renvoyer dans ${formatTemps(tempsRestant)}` : '🔄 Renvoyer le code' }}
          </button>
        </div>

        <div class="auth-footer-link">
          <router-link to="/verify-identity">← Retour</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router       = useRouter()
const code         = ref('')
const erreur       = ref('')
const loading      = ref(false)
const tempsRestant = ref(600)
const email        = ref(sessionStorage.getItem('otp_email') || 'votre email')
let timer = null

onMounted(() => {
  timer = setInterval(() => { if (tempsRestant.value > 0) tempsRestant.value-- }, 1000)
})
onUnmounted(() => clearInterval(timer))

function formatTemps(s) {
  return `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`
}

async function verifierOtp() {
  erreur.value = ''
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 700))
    if (code.value === '123456') {
      sessionStorage.setItem('otp_verified','true')
      router.push('/set-password')
    } else {
      erreur.value = 'Code incorrect. Veuillez réessayer.'
    }
  } finally { loading.value = false }
}

function renvoyerOtp() {
  tempsRestant.value = 600
  code.value = ''
  erreur.value = ''
}
</script>

<style scoped>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.auth-page { min-height: 100vh; display: flex; font-family: 'Segoe UI', system-ui, sans-serif; }

.auth-left {
  width: 42%;
  background: linear-gradient(160deg, #060e1f 0%, #0a1628 40%, #0f2347 100%);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 3rem 2.5rem; position: relative; overflow: hidden;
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
.auth-step-num.done   { background: linear-gradient(135deg,#166534,#22c55e); box-shadow: 0 4px 12px rgba(34,197,94,0.4); }
.auth-step-num.muted  { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.3); box-shadow: none; }
.auth-step-title      { font-size: .88rem; font-weight: 600; color: #fff; }
.auth-step-title.muted{ color: rgba(255,255,255,0.3); }
.auth-step-desc       { font-size: .72rem; color: rgba(255,255,255,0.35); margin-top: .15rem; }
.auth-step-connector  { width: 2px; height: 28px; background: rgba(255,255,255,0.08); margin: .3rem 0 .3rem 15px; }
.auth-step-connector.active { background: linear-gradient(180deg,#22c55e,#2E75B6); }

.auth-circles { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.ac { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.03); }
.ac1 { width: 350px; height: 350px; top: -120px; right: -120px; }
.ac2 { width: 250px; height: 250px; bottom: -80px; left: -80px; }
.ac3 { width: 180px; height: 180px; top: 55%; left: 55%; transform: translate(-50%,-50%); }

.auth-right {
  width: 58%; background: #f0f4f8;
  display: flex; align-items: center; justify-content: center; padding: 2rem;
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

.auth-progress { height: 4px; background: #f3f4f6; border-radius: 50px; margin-bottom: 1.75rem; overflow: hidden; }
.auth-progress-bar { height: 100%; background: linear-gradient(90deg,#1B3A6B,#2E75B6); border-radius: 50px; transition: width .4s; }

.otp-timer-box {
  display: flex; align-items: center; gap: 1rem;
  background: linear-gradient(135deg,#1B3A6B,#2E75B6);
  border-radius: 16px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; position: relative; overflow: hidden;
}
.otp-timer-box.urgent { background: linear-gradient(135deg,#7f1d1d,#ef4444); }
.otp-timer-icon { font-size: 1.5rem; }
.otp-timer-value { font-size: 1.4rem; font-weight: 800; color: #fff; line-height: 1; }
.otp-timer-label { font-size: .72rem; color: rgba(255,255,255,0.65); margin-top: .2rem; }
.otp-timer-ring  { margin-left: auto; }

.auth-alert { padding: .7rem 1rem; border-radius: 10px; font-size: .85rem; margin-bottom: 1.25rem; }
.auth-alert.danger { background: #fee2e2; color: #991b1b; }

.auth-field { margin-bottom: 1.1rem; }
.auth-field label {
  display: block; font-size: .75rem; font-weight: 700;
  color: #374151; text-transform: uppercase; letter-spacing: .5px; margin-bottom: .4rem;
}
.otp-input {
  width: 100%; padding: 1rem;
  border: 2px solid #e5e7eb; border-radius: 14px;
  font-size: 1.8rem; font-weight: 800; letter-spacing: .8rem;
  text-align: center; outline: none; transition: all .2s;
  background: #fafafa; color: #0a1628;
}
.otp-input:focus { border-color: #2E75B6; background: #fff; box-shadow: 0 0 0 3px rgba(46,117,182,0.1); }

.auth-btn {
  width: 100%; padding: .85rem;
  background: linear-gradient(135deg,#0a1628,#2E75B6);
  color: #fff; border: none; border-radius: 12px;
  font-size: .95rem; font-weight: 700; cursor: pointer;
  transition: all .2s; margin-top: .5rem;
  display: flex; align-items: center; justify-content: center; gap: .5rem;
}
.auth-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(10,22,40,0.3); }
.auth-btn:disabled { opacity: .6; cursor: not-allowed; }

.otp-resend { text-align: center; margin-top: 1rem; }
.otp-resend button {
  background: none; border: none; color: #2E75B6;
  font-size: .85rem; font-weight: 600; cursor: pointer; transition: all .2s;
}
.otp-resend button:disabled { color: #9ca3af; cursor: not-allowed; }
.otp-resend button:not(:disabled):hover { text-decoration: underline; }

.auth-footer-link { text-align: center; margin-top: 1rem; font-size: .85rem; }
.auth-footer-link a { color: #2E75B6; text-decoration: none; font-weight: 500; }

@media (max-width: 768px) { .auth-left { display: none; } .auth-right { width: 100%; } }
</style>