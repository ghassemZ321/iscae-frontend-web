<template>
  <div class="nouvelle-rec-page">

    <!-- HEADER -->
    <div class="page-header mb-4">
      <button class="btn-back" @click="router.back()">← Retour</button>
      <div>
        <h4 class="page-title">📝 Nouvelle Réclamation</h4>
        <p class="page-subtitle">Contestez une note de devoir, examen ou rattrapage</p>
      </div>
    </div>

    <!-- SUCCÈS -->
    <div v-if="succes" class="success-card">
      <div class="success-icon">🎉</div>
      <h5>Réclamation soumise avec succès !</h5>
      <p>Votre référence: <strong>{{ referenceGeneree }}</strong></p>
      <p class="text-muted small">L'administration va traiter votre demande dans les plus brefs délais.</p>
      <router-link to="/reclamations" class="btn-primary-modern">
        Voir mes réclamations →
      </router-link>
    </div>

    <!-- FORMULAIRE -->
    <div v-else class="form-card">

      <!-- Étapes -->
      <div class="steps-bar mb-4">
        <div class="step" :class="etape >= 1 ? 'done' : ''">
          <div class="step-circle">{{ etape > 1 ? '✓' : '1' }}</div>
          <span>Matière</span>
        </div>
        <div class="step-line" :class="etape >= 2 ? 'done' : ''"></div>
        <div class="step" :class="etape >= 2 ? 'done' : ''">
          <div class="step-circle">{{ etape > 2 ? '✓' : '2' }}</div>
          <span>Note</span>
        </div>
        <div class="step-line" :class="etape >= 3 ? 'done' : ''"></div>
        <div class="step" :class="etape >= 3 ? 'done' : ''">
          <div class="step-circle">3</div>
          <span>Détails</span>
        </div>
      </div>

      <form @submit.prevent="soumettre">

        <!-- ÉTAPE 1 — Matière -->
        <div v-if="etape === 1">
          <h6 class="step-title">Sélectionnez la matière concernée</h6>

          <div class="modern-field mb-3">
            <label>Semestre</label>
            <select v-model="form.semestre" required @change="form.matiere = ''">
              <option value="">-- Choisir --</option>
              <option value="S1">Semestre 1</option>
              <option value="S2">Semestre 2</option>
            </select>
          </div>

          <div class="modern-field mb-4">
            <label>Matière</label>
            <select v-model="form.matiere" required :disabled="!form.semestre">
              <option value="">-- Choisir --</option>
              <option v-for="m in matieresFiltrees" :key="m.code" :value="m.code">
                {{ m.nom }}
              </option>
            </select>
          </div>

          <button
            type="button" class="btn-primary-modern w-100"
            :disabled="!form.semestre || !form.matiere"
            @click="etape = 2"
          >
            Continuer →
          </button>
        </div>

        <!-- ÉTAPE 2 — Type note -->
        <div v-if="etape === 2">
          <h6 class="step-title">Quelle note souhaitez-vous contester ?</h6>

          <div class="notes-grid mb-4">
            <div
              v-for="type in typesNotes"
              :key="type.key"
              class="note-choice"
              :class="form.typeNote === type.key ? 'selected' : ''"
              @click="form.typeNote = type.key"
            >
              <div class="note-type-label">{{ type.label }}</div>
              <div class="note-type-value" :class="type.value === '--' ? 'text-muted' : 'text-danger'">
                {{ type.value !== '--' ? type.value + '/20' : 'N/A' }}
              </div>
            </div>
          </div>

          <div class="modern-field mb-4">
            <label>Note réclamée (votre estimation)</label>
            <input
              v-model.number="form.noteReclamee"
              type="number" min="0" max="20" step="0.25"
              placeholder="Ex: 14"
              :class="erreurNote ? 'input-error' : ''"
              required
            />
            <span v-if="erreurNote" class="field-error">{{ erreurNote }}</span>
          </div>

          <div class="d-flex gap-2">
            <button type="button" class="btn-outline-modern" @click="etape = 1">← Retour</button>
            <button
              type="button" class="btn-primary-modern flex-grow-1"
              :disabled="!form.typeNote || !form.noteReclamee || !!erreurNote"
              @click="etape = 3"
            >
              Continuer →
            </button>
          </div>
        </div>

        <!-- ÉTAPE 3 — Justification -->
        <div v-if="etape === 3">
          <h6 class="step-title">Expliquez votre réclamation</h6>

          <!-- Résumé -->
          <div class="recap-box mb-3">
            <div class="recap-item">
              <span class="recap-label">Matière</span>
              <span class="recap-value">{{ nomMatiere }}</span>
            </div>
            <div class="recap-item">
              <span class="recap-label">Type</span>
              <span class="recap-value">{{ form.typeNote }}</span>
            </div>
            <div class="recap-item">
              <span class="recap-label">Actuelle → Réclamée</span>
              <span class="recap-value text-danger">{{ noteActuelleAffichee }}/20</span>
              <span class="recap-arrow">→</span>
              <span class="recap-value text-primary">{{ form.noteReclamee }}/20</span>
            </div>
          </div>

          <div class="modern-field mb-3">
            <label>
              Justification
              <span class="field-hint">(min. 20 caractères)</span>
            </label>
            <textarea
              v-model="form.justification"
              rows="4"
              placeholder="Expliquez pourquoi vous contestez cette note..."
              required
            ></textarea>
            <div class="char-count" :class="form.justification.length >= 20 ? 'ok' : 'ko'">
              {{ form.justification.length }} / 20 min
            </div>
          </div>

          <div class="modern-field mb-4">
            <label>
              Pièce jointe
              <span class="field-hint">(optionnel — PDF, JPG, PNG ≤ 5 Mo)</span>
            </label>
            <div class="upload-zone" @click="$refs.fileInput.click()">
              <span v-if="!form.fichier">📎 Cliquez pour joindre un document</span>
              <span v-else class="text-success">✅ {{ form.fichier.name }}</span>
            </div>
            <input ref="fileInput" type="file" accept=".pdf,.jpg,.jpeg,.png" class="d-none" @change="verifierFichier" />
            <span v-if="erreurFichier" class="field-error">{{ erreurFichier }}</span>
          </div>

          <div class="d-flex gap-2">
            <button type="button" class="btn-outline-modern" @click="etape = 2">← Retour</button>
            <button
              type="submit" class="btn-primary-modern flex-grow-1"
              :disabled="loading || form.justification.length < 20"
            >
              <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
              {{ loading ? 'Envoi...' : '🚀 Soumettre la réclamation' }}
            </button>
          </div>
        </div>

      </form>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const etape  = ref(1)

const form = ref({
  semestre: '', matiere: '', typeNote: '',
  noteReclamee: '', justification: '', fichier: null,
})

const loading          = ref(false)
const succes           = ref(false)
const referenceGeneree = ref('')
const erreurFichier    = ref('')

const matieres = [
  { code:'ALGO', nom:'Algorithmique',    semestre:'S1', devoir:8,  examen:10, rattrapage:9    },
  { code:'BDD',  nom:'Base de données',  semestre:'S1', devoir:12, examen:11, rattrapage:null },
  { code:'RES',  nom:'Réseaux',          semestre:'S2', devoir:14, examen:9,  rattrapage:10   },
  { code:'WEB',  nom:'Développement Web',semestre:'S2', devoir:15, examen:13, rattrapage:null },
]

const matieresFiltrees = computed(() =>
  matieres.filter(m => m.semestre === form.value.semestre)
)

const matiereSelectionnee = computed(() =>
  matieres.find(m => m.code === form.value.matiere)
)

const nomMatiere = computed(() => matiereSelectionnee.value?.nom || '')

const typesNotes = computed(() => {
  const m = matiereSelectionnee.value
  if (!m) return []
  return [
    { key:'devoir',     label:'Devoir',     value: m.devoir     ?? '--' },
    { key:'examen',     label:'Examen',     value: m.examen     ?? '--' },
    { key:'rattrapage', label:'Rattrapage', value: m.rattrapage ?? '--' },
  ]
})

const noteActuelleAffichee = computed(() => {
  const m = matiereSelectionnee.value
  if (!m || !form.value.typeNote) return '--'
  return m[form.value.typeNote] ?? '--'
})

const erreurNote = computed(() => {
  if (!form.value.noteReclamee) return ''
  const actuelle = matiereSelectionnee.value?.[form.value.typeNote]
  if (form.value.noteReclamee === actuelle) return 'Doit être différente de la note actuelle'
  if (form.value.noteReclamee < 0 || form.value.noteReclamee > 20) return 'Entre 0 et 20 uniquement'
  return ''
})

function verifierFichier(e) {
  erreurFichier.value = ''
  const f = e.target.files[0]
  if (!f) return
  if (f.size > 5 * 1024 * 1024) { erreurFichier.value = 'Fichier trop volumineux (max 5 Mo)'; return }
  form.value.fichier = f
}

async function soumettre() {
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 1000))
    referenceGeneree.value = `REC-2025-${String(Math.floor(Math.random()*99999)).padStart(5,'0')}`
    succes.value = true
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.page-header { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
.btn-back {
  padding: .45rem .9rem; border: 1.5px solid #e5e7eb;
  background: white; border-radius: 10px; font-size: .85rem;
  font-weight: 600; cursor: pointer; color: #6b7280; transition: all .2s; white-space: nowrap;
}
.btn-back:hover { border-color: #2E75B6; color: #2E75B6; }
.page-title   { font-size: 1.5rem; font-weight: 700; color: #0f2347; margin: 0; }
.page-subtitle{ color: #6b7280; font-size: .85rem; margin: .2rem 0 0; }

/* ── SUCCESS ── */
.success-card {
  text-align: center; padding: 3rem 2rem;
  background: white; border-radius: 20px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
}
.success-icon { font-size: 3.5rem; margin-bottom: 1rem; }
.success-card h5 { font-weight: 700; color: #0f2347; margin-bottom: .5rem; }
.success-card p  { color: #6b7280; font-size: .9rem; }

/* ── FORM CARD ── */
.form-card {
  background: white; border-radius: 20px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07);
  padding: 2rem;
  max-width: 640px; margin: 0 auto;
}

/* ── STEPS ── */
.steps-bar {
  display: flex; align-items: center; justify-content: center; gap: 0;
}
.step { display: flex; flex-direction: column; align-items: center; gap: .3rem; }
.step-circle {
  width: 36px; height: 36px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: .85rem; font-weight: 700;
  background: #f3f4f6; color: #9ca3af; border: 2px solid #e5e7eb;
  transition: all .3s;
}
.step.done .step-circle { background: #1B3A6B; color: white; border-color: #1B3A6B; }
.step span { font-size: .72rem; color: #9ca3af; font-weight: 600; }
.step.done span { color: #1B3A6B; }
.step-line { flex: 1; height: 2px; background: #e5e7eb; margin: 0 .5rem; margin-bottom: 1.2rem; min-width: 40px; transition: all .3s; }
.step-line.done { background: #1B3A6B; }
.step-title { font-weight: 700; color: #0f2347; margin-bottom: 1.25rem; font-size: 1rem; }

/* ── NOTES GRID ── */
.notes-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: .75rem; }
.note-choice {
  border: 2px solid #e5e7eb; border-radius: 12px;
  padding: 1rem; text-align: center; cursor: pointer; transition: all .2s;
}
.note-choice:hover { border-color: #2E75B6; }
.note-choice.selected { border-color: #1B3A6B; background: #f0f5ff; }
.note-type-label { font-size: .78rem; color: #6b7280; font-weight: 600; margin-bottom: .3rem; text-transform: uppercase; }
.note-type-value { font-size: 1.3rem; font-weight: 800; }

/* ── RECAP ── */
.recap-box {
  background: #f8fafc; border-radius: 12px;
  padding: 1rem 1.25rem; display: flex; flex-wrap: wrap; gap: .75rem;
}
.recap-item { display: flex; align-items: center; gap: .4rem; }
.recap-label{ font-size: .72rem; color: #9ca3af; text-transform: uppercase; }
.recap-value{ font-size: .88rem; font-weight: 700; color: #1a1a1a; }
.recap-arrow{ color: #9ca3af; }

/* ── MODERN FIELD ── */
.modern-field label {
  display: block; font-size: .78rem; font-weight: 700;
  color: #374151; text-transform: uppercase; letter-spacing: .4px; margin-bottom: .4rem;
}
.field-hint { font-weight: 400; text-transform: none; color: #9ca3af; letter-spacing: 0; }
.modern-field select,
.modern-field input,
.modern-field textarea {
  width: 100%; padding: .7rem .9rem;
  border: 1.5px solid #e5e7eb; border-radius: 12px;
  font-size: .9rem; outline: none; transition: all .2s;
  background: #fafafa; color: #1a1a1a; font-family: inherit;
}
.modern-field select:focus,
.modern-field input:focus,
.modern-field textarea:focus {
  border-color: #2E75B6; background: white;
  box-shadow: 0 0 0 3px rgba(46,117,182,0.1);
}
.modern-field input.input-error { border-color: #ef4444; }
.field-error { font-size: .75rem; color: #ef4444; margin-top: .25rem; display: block; }
.char-count  { font-size: .75rem; margin-top: .3rem; text-align: right; }
.char-count.ok { color: #16a34a; }
.char-count.ko { color: #ef4444; }

/* ── UPLOAD ── */
.upload-zone {
  border: 2px dashed #e5e7eb; border-radius: 12px;
  padding: 1.25rem; text-align: center; cursor: pointer;
  font-size: .88rem; color: #9ca3af; transition: all .2s;
}
.upload-zone:hover { border-color: #2E75B6; color: #2E75B6; background: #f0f5ff; }

/* ── BUTTONS ── */
.btn-primary-modern {
  padding: .7rem 1.4rem; background: linear-gradient(135deg,#1B3A6B,#2E75B6);
  color: white; border: none; border-radius: 12px; font-size: .9rem;
  font-weight: 700; cursor: pointer; transition: all .2s;
  display: inline-flex; align-items: center; justify-content: center; gap: .4rem;
  text-decoration: none;
}
.btn-primary-modern:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(27,58,107,0.3); color: white; }
.btn-primary-modern:disabled { opacity: .5; cursor: not-allowed; }
.btn-primary-modern.w-100 { width: 100%; }
.btn-outline-modern {
  padding: .7rem 1.2rem; border: 1.5px solid #e5e7eb;
  background: white; border-radius: 12px; font-size: .9rem;
  font-weight: 600; color: #6b7280; cursor: pointer; transition: all .2s;
}
.btn-outline-modern:hover { border-color: #2E75B6; color: #2E75B6; }
</style>