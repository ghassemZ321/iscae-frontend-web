<template>
  <div class="auth-page">
    <div class="auth-left">
      <div class="auth-brand">
        <img src="/logo-iscae.png" alt="ISCAE" class="auth-logo" />
        <h1 class="auth-brand-title">ISCAE</h1>
        <p class="auth-brand-sub">Institut Supérieur de Commerce<br>et d'Administration des Entreprises</p>
      </div>
      <div class="auth-steps-info">
        <div class="auth-step-item">
          <div class="auth-step-num done">✓</div>
          <div>
            <div class="auth-step-title">Vérification d'identité</div>
            <div class="auth-step-desc">Complétée ✓</div>
          </div>
        </div>
        <div class="auth-step-connector active"></div>
        <div class="auth-step-item">
          <div class="auth-step-num done">✓</div>
          <div>
            <div class="auth-step-title">Code OTP</div>
            <div class="auth-step-desc">Complétée ✓</div>
          </div>
        </div>
        <div class="auth-step-connector active"></div>
        <div class="auth-step-item">
          <div class="auth-step-num">3</div>
          <div>
            <div class="auth-step-title">Mot de passe</div>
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
          <div class="auth-box-icon">🔐</div>
          <h2 class="auth-box-title">Créer votre mot de passe</h2>
          <p class="auth-box-sub">Étape 3 sur 3 — Dernière étape !</p>
        </div>

        <div class="auth-progress">
          <div class="auth-progress-bar" style="width:100%"></div>
        </div>

        <form @submit.prevent="definir">

          <div class="auth-field">
            <label>Nouveau mot de passe</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM12 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/>
                </svg>
              </span>
              <input
                v-model="mdp"
                :type="show1 ? 'text' : 'password'"
                placeholder="••••••••"
                required
              />
              <span class="auth-eye" @click="show1=!show1">{{ show1?'🙈':'👁️' }}</span>
            </div>
          </div>

          <!-- Strength bar -->
          <div class="strength-bar-wrap">
            <div class="strength-bar">
              <div class="strength-fill" :style="{ width: force+'%', background: forceCouleur }"></div>
            </div>
            <span class="strength-label" :style="{ color: forceCouleur }">{{ forceLabel }}</span>
          </div>

          <!-- Règles -->
          <div class="regles-grid">
            <div class="regle" :class="r.longueur ? 'ok' : ''">
              <span>{{ r.longueur ? '✅' : '○' }}</span> Min. 8 caractères
            </div>
            <div class="regle" :class="r.majuscule ? 'ok' : ''">
              <span>{{ r.majuscule ? '✅' : '○' }}</span> 1 Majuscule
            </div>
            <div class="regle" :class="r.chiffre ? 'ok' : ''">
              <span>{{ r.chiffre ? '✅' : '○' }}</span> 1 Chiffre
            </div>
            <div class="regle" :class="r.special ? 'ok' : ''">
              <span>{{ r.special ? '✅' : '○' }}</span> 1 Caractère spécial
            </div>
          </div>

          <div class="auth-field">
            <label>Confirmer le mot de passe</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM12 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z"/>
                </svg>
              </span>
              <input
                v-model="confirm"
                :type="show2 ? 'text' : 'password'"
                placeholder="••••••••"
                :class="confirm && mdp !== confirm ? 'input-error' : ''"
                required
              />
              <span class="auth-eye" @click="show2=!show2">{{ show2?'🙈':'👁️' }}</span>
            </div>
            <span v-if="confirm && mdp !== confirm" class="field-error">
              Les mots de passe ne correspondent pas
            </span>
          </div>

          <button type="submit" class="auth-btn" :disabled="!valide || loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Enregistrement...' : '🚀 Créer mon compte' }}
          </button>

        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router  = useRouter()
const mdp     = ref('')
const confirm = ref('')
const loading = ref(false)
const show1   = ref(false)
const show2   = ref(false)

const r = computed(() => ({
  longueur:  mdp.value.length >= 8,
  majuscule: /[A-Z]/.test(mdp.value),
  chiffre:   /[0-9]/.test(mdp.value),
  special:   /[^A-Za-z0-9]/.test(mdp.value),
}))

const force = computed(() => {
  let s = 0
  if (r.value.longueur)  s += 25
  if (r.value.majuscule) s += 25
  if (r.value.chiffre)   s += 25
  if (r.value.special)   s += 25
  return s
})

const forceCouleur = computed(() => {
  if (force.value <= 25)  return '#ef4444'
  if (force.value <= 50)  return '#f97316'
  if (force.value <= 75)  return '#f59e0b'
  return '#22c55e'
})

const forceLabel = computed(() => {
  if (force.value <= 25)  return 'Très faible'
  if (force.value <= 50)  return 'Faible'
  if (force.value <= 75)  return 'Moyen'
  return 'Fort ✅'
})

const valide = computed(() =>
  r.value.longueur && r.value.majuscule && r.value.chiffre && mdp.value === confirm.value
)

async function definir() {
  loading.value = true
  try {
    await new Promise(res => setTimeout(res, 900))
    sessionStorage.clear()
    router.push({ path: '/login', query: { success: '1' } })
  } finally { loading.value = false }
}
</script>

<style scoped>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.auth-page { min-height: 100vh; display: flex; font-family: 'Segoe UI', system-ui, sans-serif; }

.auth-left {
  width: 42%;
  background: linear-gradient(160deg,#060e1f 0%,#0a1628 40%,#0f2347 100%);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 3rem 2.5rem; position: relative; overflow: hidden;
}
.auth-brand { text-align: center; position: relative; z-index: 2; margin-bottom: 3rem; }
.auth-logo  { width: 90px; height: 90px; object-fit: contain; margin-bottom: 1rem; filter: drop-shadow(0 4px 16px rgba(0,0,0,0.5)); }
.auth-brand-title { font-size: 2.5rem; font-weight: 800; color: #fff; letter-spacing: 3px; margin-bottom: .4rem; }
.auth-brand-sub   { color: rgba(255,255,255,0.45); font-size: .85rem; line-height: 1.7; }
.auth-steps-info  { width: 100%; position: relative; z-index: 2; }
.auth-step-item   { display: flex; align-items: flex-start; gap: .875rem; }
.auth-step-num {
  width: 32px; height: 32px; border-radius: 50%;
  background: linear-gradient(135deg,#2E75B6,#1B3A6B);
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
.auth-progress-bar { height: 100%; background: linear-gradient(90deg,#166534,#22c55e); border-radius: 50px; }

.auth-field { margin-bottom: 1rem; }
.auth-field label {
  display: block; font-size: .75rem; font-weight: 700;
  color: #374151; text-transform: uppercase; letter-spacing: .5px; margin-bottom: .4rem;
}
.auth-input-wrap { position: relative; display: flex; align-items: center; }
.auth-input-icon { position: absolute; left: .9rem; color: #9ca3af; display: flex; align-items: center; pointer-events: none; }
.auth-eye { position: absolute; right: .9rem; cursor: pointer; font-size: 1rem; }
.auth-input-wrap input {
  width: 100%; padding: .72rem .9rem .72rem 2.75rem;
  border: 1.5px solid #e5e7eb; border-radius: 12px;
  font-size: .9rem; outline: none; transition: all .2s;
  background: #fafafa; color: #1a1a1a;
}
.auth-input-wrap input:focus { border-color: #2E75B6; background: #fff; box-shadow: 0 0 0 3px rgba(46,117,182,0.1); }
.auth-input-wrap input.input-error { border-color: #ef4444; }
.field-error { font-size: .75rem; color: #ef4444; margin-top: .25rem; display: block; }

/* Strength */
.strength-bar-wrap { display: flex; align-items: center; gap: .75rem; margin-bottom: 1rem; }
.strength-bar  { flex: 1; height: 6px; background: #f3f4f6; border-radius: 50px; overflow: hidden; }
.strength-fill { height: 100%; border-radius: 50px; transition: all .3s; }
.strength-label{ font-size: .75rem; font-weight: 600; white-space: nowrap; }

/* Règles */
.regles-grid {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: .4rem; margin-bottom: 1rem;
}
.regle {
  display: flex; align-items: center; gap: .35rem;
  font-size: .75rem; color: #9ca3af; background: #f9fafb;
  padding: .35rem .7rem; border-radius: 8px;
  border: 1px solid #f3f4f6; transition: all .2s;
}
.regle.ok { color: #166534; background: #f0fdf4; border-color: #bbf7d0; }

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

@media (max-width: 768px) { .auth-left { display: none; } .auth-right { width: 100%; } }
</style>