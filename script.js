/* ===========================
   FreshMart — script.js
   Busca em tempo real + carrossel
   =========================== */

/* ---- Referências ---- */
const searchInput  = document.getElementById('searchInput');
const searchStatus = document.getElementById('search-status');
const noResults    = document.getElementById('noResults');
const searchTerm   = document.getElementById('searchTerm');
const ofertaGrid   = document.getElementById('ofertaGrid');
const hamburger    = document.getElementById('hamburger');
const subnav       = document.getElementById('subnav');

/* ---- Menu mobile ---- */
hamburger.addEventListener('click', () => {
  subnav.classList.toggle('open');
});

/* ---- Busca em tempo real ---- */
function searchProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const cards  = document.querySelectorAll('.prod-card');
  let   visible = 0;

  cards.forEach(card => {
    const nome = card.dataset.nome.toLowerCase();
    if (nome.includes(query)) {
      card.classList.remove('hidden');
      // Highlight do texto
      const nomEl = card.querySelector('.prod-nome');
      if (query) {
        nomEl.innerHTML = highlightText(card.dataset.nome, query);
      } else {
        nomEl.textContent = card.dataset.nome;
      }
      visible++;
    } else {
      card.classList.add('hidden');
    }
  });

  noResults.style.display = visible === 0 ? 'block' : 'none';
  searchTerm.textContent  = searchInput.value.trim();

  if (query === '') {
    searchStatus.textContent = 'Mostrando todas as ofertas da semana';
    cards.forEach(c => {
      c.querySelector('.prod-nome').textContent = c.dataset.nome;
    });
  } else {
    searchStatus.textContent = `${visible} produto(s) encontrado(s) para "${searchInput.value.trim()}"`;
  }
}

/* ---- Limpar busca ---- */
function clearSearch() {
  searchInput.value = '';
  searchProducts();
  document.getElementById('oferta-grid').scrollIntoView({ behavior: 'smooth' });
}

/* ---- Highlight helper ---- */
function highlightText(text, query) {
  const re  = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(re, '<mark class="highlight">$1</mark>');
}
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ---- Botões de adicionar ---- */
document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.prod-card');
    const nome = card.dataset.nome;
    const preco = card.querySelector('.preco').textContent;
    showToast(`🛒 ${nome} (${preco}) adicionado!`);
  });
});

/* ---- Carrossel do banner ---- */
let currentSlide = 0;
const slides = document.querySelectorAll('.banner-slide');
const dots   = document.querySelectorAll('.dot');

function goSlide(idx) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

// Auto-play a cada 4s
setInterval(() => {
  goSlide((currentSlide + 1) % slides.length);
}, 4000);

/* ---- Toast ---- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ---- Permitir busca com Enter ---- */
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchProducts();
    document.getElementById('oferta-grid').scrollIntoView({ behavior: 'smooth' });
  }
});
