import { createRouter, createWebHistory } from 'vue-router'

// Layouts
import EtudiantLayout from '../components/EtudiantLayout.vue'
import AdminLayout    from '../components/AdminLayout.vue'

// Auth
import LoginView           from '../views/auth/LoginView.vue'
import VerifyIdentityView  from '../views/auth/VerifyIdentityView.vue'
import OtpView             from '../views/auth/OtpView.vue'
import SetPasswordView     from '../views/auth/SetPasswordView.vue'

// Etudiant
import AccueilView             from '../views/etudiant/AccueilView.vue'
import NotesView               from '../views/etudiant/NotesView.vue'
import ReclamationsView        from '../views/etudiant/ReclamationsView.vue'
import NouvelleReclamationView from '../views/etudiant/NouvelleReclamationView.vue'
import DetailReclamationView   from '../views/etudiant/DetailReclamationView.vue'
import NotificationsView       from '../views/etudiant/NotificationsView.vue'
import ProfilView              from '../views/etudiant/ProfilView.vue'

// Admin
import DashboardView              from '../views/admin/DashboardView.vue'
import ReclamationsAdminView      from '../views/admin/ReclamationsAdminView.vue'
import DetailReclamationAdminView from '../views/admin/DetailReclamationAdminView.vue'
import EtudiantsView              from '../views/admin/EtudiantsView.vue'
import NotesAdminView             from '../views/admin/NotesView.vue'
import ProfilAdminView            from '../views/admin/ProfilAdminView.vue'

const routes = [

  // ── Auth ──────────────────────────────────────
  { path: '/',                redirect: '/login' },
  { path: '/login',           component: LoginView,         meta: { guest: true } },
  { path: '/verify-identity', component: VerifyIdentityView,meta: { guest: true } },
  { path: '/otp',             component: OtpView,           meta: { guest: true } },
  { path: '/set-password',    component: SetPasswordView,   meta: { guest: true } },

  // ── Etudiant ──────────────────────────────────
  {
    path: '/',
    component: EtudiantLayout,
    meta: { requiresAuth: true, role: 'etudiant' },
    children: [
      { path: 'accueil',          component: AccueilView },
      { path: 'notes',            component: NotesView },
      { path: 'reclamations',     component: ReclamationsView },
      { path: 'reclamations/new', component: NouvelleReclamationView },
      { path: 'reclamations/:id', component: DetailReclamationView },
      { path: 'notifications',    component: NotificationsView },
      { path: 'profil',           component: ProfilView },
    ]
  },

  // ── Admin ──────────────────────────────────────
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      { path: '',                redirect: '/admin/dashboard' },
      { path: 'dashboard',       component: DashboardView },
      { path: 'reclamations',    component: ReclamationsAdminView },
      { path: 'reclamations/:id',component: DetailReclamationAdminView },
      { path: 'etudiants',       component: EtudiantsView },
      { path: 'notes',           component: NotesAdminView },
      { path: 'profil',          component: ProfilAdminView },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ── Guard ──────────────────────────────────────
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const role  = localStorage.getItem('role')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.meta.guest && token) {
    role === 'admin' ? next('/admin/dashboard') : next('/accueil')
  } else if (to.meta.role && to.meta.role !== role) {
    role === 'admin' ? next('/admin/dashboard') : next('/accueil')
  } else {
    next()
  }
})

export default router