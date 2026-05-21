// ============================================================
// Miraculum — Autenticação e Controle de Acesso por Perfil
// ============================================================
// Coleção Firestore: usuarios
//   Documento: uid do Firebase Auth
//   Campos: nome (string), perfil ('admin' | 'vendedor')
// ============================================================

const PAGINAS_POR_PERFIL = {
  admin:    ['index', 'vendas', 'estoque', 'clientes', 'historico', 'relatorios', 'caixa', 'categorias', 'perfil'],
  vendedor: ['vendas', 'estoque', 'clientes', 'historico', 'perfil']
};

const HOME_POR_PERFIL = {
  admin:    'index.html',
  vendedor: 'vendas.html'
};

// Exportados globalmente — usados por nav.js e pelas páginas
var authUsuario = null;   // objeto firebase.User
var authPerfil  = null;   // { uid, email, nome, perfil }

/**
 * Verifica autenticação e permissão.
 * - Redireciona para login.html se não autenticado.
 * - Redireciona para a home do perfil se sem permissão para a página.
 * - Resolve com { user, perfil } quando OK.
 * - Torna o body visível apenas após validação.
 */
function requireAuth(pagina) {
  return new Promise(function(resolve) {
    // Escuta apenas o primeiro evento de estado
    var unsubscribe = firebase.auth().onAuthStateChanged(async function(user) {
      unsubscribe();

      if (!user) {
        window.location.replace('login.html');
        return;
      }

      try {
        var snap = await db.collection('usuarios').doc(user.uid).get();

        if (!snap.exists) {
          // Usuário autenticado mas sem perfil cadastrado
          await firebase.auth().signOut();
          window.location.replace('login.html');
          return;
        }

        var dados       = snap.data();
        var perfilDados = { uid: user.uid, email: user.email, nome: dados.nome || user.email, perfil: dados.perfil };
        var permitidas  = PAGINAS_POR_PERFIL[perfilDados.perfil] || [];

        if (!permitidas.includes(pagina)) {
          window.location.replace(HOME_POR_PERFIL[perfilDados.perfil] || 'login.html');
          return;
        }

        authUsuario = user;
        authPerfil  = perfilDados;

        // Revela a página somente após autorização confirmada
        document.body.style.visibility = 'visible';
        resolve({ user: user, perfil: perfilDados });

      } catch (err) {
        console.error('Erro de autenticação:', err);
        window.location.replace('login.html');
      }
    });
  });
}

/** Faz logout e redireciona para login.html */
async function logout() {
  try {
    await firebase.auth().signOut();
  } finally {
    window.location.replace('login.html');
  }
}
