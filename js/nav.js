// ============================================================
// Miraculum — Navegação Global com Controle de Perfil
// ============================================================

var NAV_LINKS = [
  { page: 'index',      icon: '📊', label: 'Dashboard',   perfis: ['admin'] },
  { page: 'vendas',     icon: '🛒', label: 'Nova Venda',  perfis: ['admin', 'vendedor'] },
  { page: 'estoque',    icon: '📦', label: 'Estoque',     perfis: ['admin', 'vendedor'] },
  { page: 'clientes',   icon: '👥', label: 'Clientes',    perfis: ['admin'] },
  { page: 'historico',  icon: '📋', label: 'Histórico',   perfis: ['admin'] },
  { page: 'relatorios', icon: '📈', label: 'Relatórios',  perfis: ['admin'] },
  { page: 'caixa',       icon: '💰', label: 'Caixa',       perfis: ['admin'] },
  { page: 'categorias', icon: '🏷️', label: 'Categorias',  perfis: ['admin'] },
  { page: 'perfil',     icon: '⚙',  label: 'Meu Perfil',  perfis: ['admin', 'vendedor'] }
];

/**
 * Injeta o menu de navegação filtrado pelo perfil do usuário.
 * @param {string} currentPage - slug da página atual (ex: 'estoque')
 * @param {string} perfil      - 'admin' | 'vendedor'
 */
function injectNav(currentPage, perfil) {
  var container = document.getElementById('nav-container');
  if (!container) return;

  var linksVisiveis = NAV_LINKS.filter(function(l) {
    return !perfil || l.perfis.includes(perfil);
  });

  var homeUrl = perfil === 'vendedor' ? 'vendas.html' : 'index.html';
  var nomeExib = (typeof authPerfil !== 'undefined' && authPerfil)
    ? (authPerfil.nome || authPerfil.email)
    : '';
  var badgePerfil = perfil === 'admin'
    ? '<span style="color:var(--gold);font-size:0.7rem;display:block">⚙ Administrador</span>'
    : '<span style="color:rgba(255,255,255,0.5);font-size:0.7rem;display:block">🏪 Vendedor</span>';

  container.innerHTML = `
    <nav class="nav" role="navigation" aria-label="Menu principal">
      <div class="nav-header">
        <a href="${homeUrl}" class="nav-brand">
          ✝ Miraculum
          <small>Artigos Religiosos</small>
        </a>
        <button class="nav-toggle" id="navToggle" onclick="toggleNav()"
                aria-label="Abrir menu" aria-expanded="false">&#9776;</button>
      </div>

      <div class="nav-menu" id="navMenu" role="menubar">
        ${linksVisiveis.map(function(l) {
          return `<a href="${l.page}.html" data-page="${l.page}" role="menuitem">
            <span class="nav-icon">${l.icon}</span> ${l.label}
          </a>`;
        }).join('')}

        <!-- Bloco do usuário logado -->
        <div class="nav-user-block">
          <div class="nav-user-info">
            <span style="font-size:1.1rem">👤</span>
            <div style="min-width:0">
              <span class="nav-user-name">${nomeExib}</span>
              ${badgePerfil}
            </div>
          </div>
          <button onclick="logout()" class="btn btn-sm btn-danger nav-logout-btn">
            ⬡ Sair
          </button>
        </div>
      </div>
    </nav>
  `;

  // Marca link ativo
  if (currentPage) {
    var active = container.querySelector('[data-page="' + currentPage + '"]');
    if (active) active.classList.add('active');
  }

  // Fecha menu ao clicar em link (mobile)
  container.querySelectorAll('.nav-menu a').forEach(function(link) {
    link.addEventListener('click', function() {
      var menu = document.getElementById('navMenu');
      if (menu) menu.classList.remove('open');
    });
  });
}

function toggleNav() {
  var menu   = document.getElementById('navMenu');
  var toggle = document.getElementById('navToggle');
  if (!menu) return;
  var isOpen = menu.classList.toggle('open');
  if (toggle) toggle.setAttribute('aria-expanded', String(isOpen));
}

// Fecha menu ao clicar fora
document.addEventListener('click', function(e) {
  var nav = document.querySelector('.nav');
  if (nav && !nav.contains(e.target)) {
    var menu = document.getElementById('navMenu');
    if (menu) menu.classList.remove('open');
  }
});

// ── Utilitários globais de formatação ────────────────────────

function fmtMoney(value) {
  return 'R$ ' + Number(value || 0).toFixed(2).replace('.', ',');
}

function fmtDateTime(timestamp) {
  if (!timestamp) return '—';
  var d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return d.toLocaleDateString('pt-BR') + ' ' +
         d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function fmtDate(timestamp) {
  if (!timestamp) return '—';
  var d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return d.toLocaleDateString('pt-BR');
}
