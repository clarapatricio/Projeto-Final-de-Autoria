const STORAGE_KEY = 'diario_literario_v8';
const CORES = ['#7B6D8D', '#C4A819', '#8B1E24', '#4A6B7C', '#8E1D6D', '#5E497A', '#E84A6F', '#1F8A70', '#D99B16'];
const $ = id => document.getElementById(id);

const FILME = {
  id: 'hero-notting-hill',
  title: 'Notting Hill (Um Lugar Chamado Notting Hill)',
  author: 'Dir. Roger Michell • Roteiro: Richard Curtis',
  genre: 'Filme • 1999',
  color: '#2C679F',
  rating: 5,
  trailer: 'https://www.youtube.com/watch?v=4RI0QvaGoiI',
  cover: 'imagens/capa_filme.jpg',
  description: 'William Thacker é o pacato dono de uma livraria em Notting Hill cuja rotina muda quando a estrela do cinema Anna Scott entra em sua loja.'
};

const CRIADORAS = [
  { id: 'c1', title: 'Assistente do Vilão', author: 'Hannah Nicole Maehrer', genre: 'Romantasia', color: '#7B6D8D', rating: 5, cover: 'imagens/assistente_do_vilão.jpg', description: 'Evie Sage acaba contratada como assistente pessoal do temido Vilão do reino.' },
  { id: 'c2', title: 'Melhor do que nos filmes', author: 'Lynn Painter', genre: 'Comédia Romântica', color: '#C4A819', rating: 5, cover: 'imagens/melhor_que_nos_filmes.jpg', description: 'Liz Buxbaum faz um acordo com seu vizinho implicante para conquistar o crush da infância.' },
  { id: 'c3', title: 'Harry Potter e a Pedra Filosofal', author: 'J.K. Rowling', genre: 'Fantasia', color: '#8B1E24', rating: 5, cover: 'imagens/harry_potter1.jpg', description: 'Aos onze anos, Harry Potter descobre que é um bruxo e recebe uma carta para estudar em Hogwarts.' },
  { id: 'c4', title: 'A pequena loja dos grandes milagres', author: 'Jenny Colgan', genre: 'Realismo Mágico', color: '#4A6B7C', rating: 4, cover: 'imagens/a_pequena_loja_dos_grandes_milagres.jpg', description: 'Uma história acolhedora sobre recomeços, livros e encontrar o lugar certo para chamar de lar.' },
  { id: 'c5', title: 'É assim que acaba', author: 'Colleen Hoover', genre: 'Drama / Romance', color: '#8E1D6D', rating: 5, cover: 'imagens/e_assim_que_acaba.jpg', description: 'Lily Bloom precisará de coragem para tomar a decisão mais difícil de sua história.' },
  { id: 'c6', title: 'Não é como nos filmes', author: 'Lynn Painter', genre: 'Comédia Romântica', color: '#5E497A', rating: 5, cover: 'imagens/nao_e_como_nos_filmes.jpg', description: 'A continuação apaixonante acompanhando Liz e Wes na faculdade.' },
  { id: 'c7', title: 'Um amor cinco estrelas', author: "Beth O'Leary", genre: 'Romance', color: '#E84A6F', rating: 4, cover: 'imagens/um_amor_cinco_estrelas..jpg', description: 'Uma comédia romântica leve e envolvente cheia de encontros inesperados.' },
  { id: 'c8', title: 'Enrolada em Você', author: 'Christina Lauren', genre: 'Young Adult', color: '#1F8A70', rating: 4, cover: 'imagens/enrolada_em_voce.jpg', description: 'Rey e Fitz se aproximam com um trabalho da faculdade e muda os planos,' },
  { id: 'c9', title: 'Sorte no Amor', author: 'Lynn Painter', genre: 'Romance', color: '#D99B16', rating: 4, cover: 'imagens/sorte_no_amor.jpg', description: 'Haille e Jack fazem uma aposta pra ver quem encontra o amor primeiro.' },
  { id: 'c10', title: 'Teto para Dois', author: "Beth O'Leary", genre: 'Romance Contempôraneo', color: '#6AB4A5', rating: 4, cover: 'imagens/teto_para_dois.jpg', description: 'Tiffy precisa de um ludar para morar e encontra Leon.'},
  { id: 'c11', title: 'Divinos Rivais', author: 'Recbecca Ross', genre: 'Romantasia', color: '#0760B0', rating: 4, cover: 'imagens/divinos_rivais.jpg', description: 'Iris e Roman desenvolvem um vínculo secreto por meio de cartas mágicas.'},
  { id: 'c12', title: 'Apostando do Amor', author: 'Lynn Painter', genre: 'Romance', color: '#3dbca9', rating: 5, cover: 'imagens/apostando_no_amor.jpg', description: 'Charlie e Bailey fingem um namoro pra afastar o padrasto da Bailey.'},
  { id: 'c13', title: 'Loucos por Livros', author: 'Emily Henry', genre: 'Comédia Romântica', color: '#4DBAD7', rating: 5, cover: 'imagens/loucos_por_livros.jpg', description: 'Nora vai passar uma temporada na Carolina do Norte e acaba esbarrando em Charlie.'},
  { id: 'c14', title: 'Caraval', author: 'Stephane Garber', genre: 'Fantasia', color: '#A81D32', rating: 5, cover: 'imagens/caraval.jpg', description: 'Scarllet e sua irmã participam do famoso jogo Caraval.' },
  { id: 'c15', title: 'Eu e Esse Meu Coração', author: 'C.C Hunter', genre: 'Romance Juvenil', color: '#D1437C', rating: 5, cover: 'imagens/eu_e_esse_meu_coração.jpg', description: 'Leah tem um coração artificial e quando finalmente acha um doador descobre que ele é de um garoto que tirou a vida.' },
  { id: 'c16', title: 'Confiando em nos Dois', author: 'Lynn Painter', genre: 'Romance Juvenil', color: '#C84F06', rating: 5, cover: 'imagens/confiando_em_nos_dois.jpg', description: 'Julia se muda para Nova York quando sua família ganha uma herança e com dificuldades pede ajuda para seu vizinho misterioso.' },
  { id: 'c17', title: 'O Massacre da Família Hope', author: 'Riley Sager', genre: 'Suspense', color: '#EB2B12', rating: 4, cover: 'imagens/o_massacre_da_familia_hope.jpg', description: 'Em 1929 houve um crime bárbaro em Maine, anos depois Lenora Hope escreve uma frase: Quero contar tudo.' },
  { id: 'c18', title: 'Vermelho, Branco e Sangue Azul', author: 'Casey McQuistion', genre: 'Romance LGBT', color: '#F0617B', rating: 5, cover: 'imagens/vermelho_branco_e_sangue_azul.jpg', description: "Alex e Henry tem que passar um final de semana fingindo que são amigos, após aparecerem na mídia 'brigando'." },
  { id: 'c19', title: 'Flores para Algernon', author: 'Daniel Keyes', genre: 'Ficção Científica', color: '#F3B503', rating: 5, cover: 'imagens/flores_para_algeron.jpg', description: 'Charlie Gordon se torna a primeira cobaia para uma cirurgia cerebral capaz de aumentar seu QI.'},
  { id: 'c20', title: 'A Mecânica do Amor', author: 'Alexene Farol Follmuth', genre: 'Romance Contempôraneo', color: '#BE312D', rating: 4, cover: 'imagens/a_mecanica_do_amor.jpg', description: 'Bel e Teo começam uma rivalidade, mas precisam se unir para trabalhar em um robô de combate.'},
  { id: 'c21', title: 'Patinando no Amor', author: 'Lynn Painter', genre: 'Romance Esportivo', color: '#1590BD', rating: 5, cover: 'imagens/patinando_no_amor.jpg', description: 'Dani e Alec eram amigos de infância, até que ela se mudou e os dois perderam o contato, após anos eles se reencontram e precisam fingir um namoro.'}

];

let state = { user: null, dark: false, books: [], current: [null, null], comments: {}, active: null, slot: 0 };

const salvar = () => localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: state.user, dark: state.dark, books: state.books, current: state.current, comments: state.comments }));
const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const capaPadrao = (t, c = '234066') => `https://placehold.co/240x360/${c.replace('#', '')}/FFFFFF?text=${encodeURIComponent((t || 'Livro').slice(0, 24))}`;
const toggle = (id, forcar) => $(id)?.classList.toggle('escondido', typeof forcar === 'boolean' ? !forcar : undefined);

function avisar(msg, verde = false) {
  const el = document.createElement('div');
  el.className = `aviso-item entrada ${verde ? 'aviso-verde' : ''}`;
  el.textContent = msg;
  $('avisos')?.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function aplicarTema() {
  document.body.classList.toggle('escuro', state.dark);
  $('icone-tema')?.setAttribute('data-lucide', state.dark ? 'sun' : 'moon');
  if (window.lucide) lucide.createIcons();
}

function alternarTema() {
  state.dark = !state.dark;
  salvar();
  aplicarTema();
  avisar(state.dark ? 'Modo Noturno ativado!' : 'Modo Claro ativado!');
}

function adicionarLivro(dados, status = 'want') {
  const existente = state.books.find(b => b.title.toLowerCase() === dados.title.toLowerCase());
  if (existente) {
    existente.status = status;
  } else {
    state.books.unshift({
      id: 'u-' + Date.now(),
      title: dados.title,
      author: dados.author || 'Autor desconhecido',
      genre: dados.genre || 'Literatura',
      cover: dados.cover || capaPadrao(dados.title),
      description: dados.description || `Obra "${dados.title}" no seu Diário Literário.`,
      status,
      favorite: false,
      rating: 5,
      color: dados.color || CORES[state.books.length % CORES.length]
    });
  }
  salvar();
  renderizar();
  avisar(`"${dados.title}" salvo!`, true);
}

function criarLivro(e) {
  e.preventDefault();
  const title = $('novo-titulo').value.trim();
  if (!title) return;
  adicionarLivro({
    title,
    author: $('novo-autor').value.trim(),
    cover: $('novo-capa').value.trim(),
    description: $('novo-desc').value.trim(),
    color: CORES[state.books.length % CORES.length]
  }, $('novo-status').value);
  e.target.reset();
  toggle('form-livro', false);
}

function favoritar(e, id) {
  if (e) e.stopPropagation();
  const livro = state.books.find(b => b.id === id);
  if (!livro) return;
  livro.favorite = !livro.favorite;
  salvar();
  renderizar();
  if (state.active?.id === id) atualizarDetalhes();
  avisar(livro.favorite ? 'Adicionado aos Favoritados!' : 'Removido dos Favoritados.');
}

function mudarStatus(id, status, e) {
  if (e) e.stopPropagation();
  const livro = state.books.find(b => b.id === id);
  if (!livro) return;
  livro.status = status;
  salvar();
  renderizar();
  if (state.active?.id === id) atualizarDetalhes();
}

function removerLivro(id, e) {
  if (e) e.stopPropagation();
  state.books = state.books.filter(b => b.id !== id);
  salvar();
  renderizar();
  avisar('Livro removido.');
}

function criarCard(b, curadoria = false) {
  const badge = curadoria ? b.genre : (b.status === 'read' ? 'Já Li' : b.status === 'want' ? 'Quero Ler' : 'Biblioteca');
  return `
    <article onclick="abrirDetalhes('${curadoria ? 'criadora' : 'usuario'}', '${b.id}')" class="card">
      <div class="card-topo" style="background-color:${b.color}">
        <div class="linha-entre">
          <span class="badge-claro">${esc(badge)}</span>
          ${!curadoria ? `<button type="button" onclick="favoritar(event, '${b.id}')" class="btn-icone"><i data-lucide="bookmark" class="icone-p ${b.favorite ? 'icone-dourado' : ''}"></i></button>` : '<span class="texto-suave">Biblioteca</span>'}
        </div>
        <div class="card-capa-linha">
          <img src="${esc(b.cover)}" onerror="this.src='${capaPadrao(b.title, b.color)}'" class="card-capa" />
          <div>
            <h4 class="card-titulo">${esc(b.title)}</h4>
            <p class="card-autor">${esc(b.author)}</p>
            <div class="linha-centro" style="margin-top:4px;font-size:11px"><i data-lucide="star" class="icone-pp icone-dourado"></i><span>${b.rating}.0</span></div>
          </div>
        </div>
      </div>
      <div class="card-corpo">
        <p class="texto-pequeno">${esc(b.description)}</p>
        ${!curadoria ? `
          <div class="card-rodape">
            <div class="linha-centro">
              <button type="button" onclick="mudarStatus('${b.id}','want',event)" class="btn-mini ${b.status === 'want' ? 'btn-primario' : 'btn-secundario'}">Quero Ler</button>
              <button type="button" onclick="mudarStatus('${b.id}','read',event)" class="btn-mini ${b.status === 'read' ? 'btn-verde' : 'btn-secundario'}">Já Li</button>
            </div>
            <div class="linha-centro">
              <button type="button" onclick="removerLivro('${b.id}',event)" class="texto-vermelho">Remover</button>
            </div>
          </div>` : `
          <div class="card-rodape">
            <button type="button" onclick="event.stopPropagation();adicionarLivro(CRIADORAS.find(x=>x.id==='${b.id}'),'want')" class="btn-mini btn-secundario">+ Quero Ler</button>
            <button type="button" onclick="event.stopPropagation();adicionarLivro(CRIADORAS.find(x=>x.id==='${b.id}'),'read')" class="btn-mini btn-secundario">+ Já Li</button>
          </div>`}
      </div>
    </article>`;
}

function renderizar() {
  if ($('nome-perfil')) $('nome-perfil').textContent = state.user?.name || 'Criar conta';

  const total = state.books.length;
  const lidos = state.books.filter(b => b.status === 'read').length;
  const pct = total ? Math.round((lidos / total) * 100) : 0;
  if ($('barra-progresso')) $('barra-progresso').style.width = `${pct}%`;
  if ($('badge-progresso')) $('badge-progresso').textContent = `${lidos} ${lidos === 1 ? 'lido' : 'lidos'}`;
  if ($('texto-progresso')) $('texto-progresso').textContent = total ? `${lidos} de ${total} concluídos (${pct}%)` : 'Adicione livros para acompanhar';

  if ($('lista-leituras')) {
  $('lista-leituras').innerHTML = state.current.map((b, i) => b ? `
    <div onclick="abrirDetalhes('atual', ${i})" class="slot-leitura" style="justify-content: space-between;">
      <div class="linha-centro">
        <img src="${esc(b.cover)}" style="width:46px;height:64px;object-fit:cover;border-radius:8px;" />
        <div><p class="texto-negrito">${esc(b.title)}</p><p class="texto-suave">${esc(b.author)}</p></div>
      </div>
      <button type="button" onclick="removerLeitura(${i}, event)" class="texto-vermelho" title="Remover leitura" style="padding: 4px 8px; font-size: 14px;">✕</button>
    </div>` : `
    <button type="button" onclick="abrirLeitura(${i})" class="slot-vazio">
      <i data-lucide="plus" class="icone-p"></i><span>Leitura ${i + 1}</span>
    </button>`).join('');
}

  const favs = state.books.filter(b => b.favorite);
  if ($('total-favoritos')) $('total-favoritos').textContent = `${favs.length} ${favs.length === 1 ? 'livro' : 'livros'}`;
  if ($('lista-favoritos')) {
    $('lista-favoritos').innerHTML = favs.length
      ? favs.map(b => `<div onclick="abrirDetalhes('usuario','${b.id}')" class="item-favorito"><img src="${esc(b.cover)}" /><p>${esc(b.title)}</p></div>`).join('')
      : '<p class="texto-suave" style="padding:16px;width:100%;text-align:center;">Marque a bandeirinha nos livros da sua estante para destacá-los aqui.</p>';
  }

const vazio = '<p class="texto-suave" style="grid-column:1/-1;text-align:center;padding:24px;">Nenhum livro adicionado ainda.</p>';

if ($('total-estante')) $('total-estante').textContent = `${total} ${total === 1 ? 'livro' : 'livros'}`;
if ($('grid-estante')) $('grid-estante').innerHTML = total ? state.books.map(b => criarCard(b, false)).join('') : vazio;

if ($('total-biblioteca')) $('total-biblioteca').textContent = `${CRIADORAS.length} ${CRIADORAS.length === 1 ? 'livro' : 'livros'}`;
if ($('grid-biblioteca')) $('grid-biblioteca').innerHTML = CRIADORAS.map(b => criarCard(b, true)).join('');

if (window.lucide) lucide.createIcons();

  if (window.lucide) lucide.createIcons();
}

function abrirModal(id) {
  if (id === 'modal-conta') {
    $('conta-nome').value = state.user?.name || '';
    $('conta-email').value = state.user?.email || '';
    toggle('area-sair', Boolean(state.user));
    if (state.user) $('usuario-logado').textContent = state.user.name;
  }
  toggle(id, true);
  if (window.lucide) lucide.createIcons();
}
const fecharModal = id => toggle(id, false);

function itemAtivo() {
  if (!state.active) return null;
  if (state.active.tipo === 'filme') return FILME;
  if (state.active.tipo === 'usuario') return state.books.find(b => b.id === state.active.id);
  if (state.active.tipo === 'atual') return state.current[state.active.id];
  return CRIADORAS.find(b => b.id === state.active.id);
}

function abrirDetalhes(tipo, id) {
  state.active = { tipo, id };
  atualizarDetalhes();
  abrirModal('modal-detalhes');
}

function atualizarDetalhes() {
  const item = itemAtivo();
  if (!item) return;
  const eUsuario = state.active.tipo === 'usuario';
  const eFilme = state.active.tipo === 'filme';

  $('det-topo').textContent = eFilme ? 'Sessão de Cinema' : 'Detalhes do Livro';
  $('det-capa').src = item.cover;
  $('det-genero').textContent = item.genre;
  $('det-titulo').textContent = item.title;
  $('det-autor').textContent = item.author;
  $('det-nota').textContent = `${item.rating || 5}.0/5.0`;
  $('det-desc').textContent = item.description;

  const btn = $('det-btn');
  toggle('det-btn', !eFilme);
  btn.textContent = eUsuario ? (item.favorite ? '★ Favoritado' : 'Favoritar') : 'Salvar na Estante';
  btn.onclick = () => eUsuario ? favoritar(null, item.id) : adicionarLivro(item, 'want');

  $('det-estrelas').innerHTML = [1, 2, 3, 4, 5].map(n => `
    <button type="button" onclick="avaliar(${n})" class="btn-fechar">
      <i data-lucide="star" class="icone-p ${n <= (item.rating || 5) ? 'icone-preenchido' : ''}"></i>
    </button>`).join('');

  const controles = $('det-controles');

  if (eFilme) {
    controles.innerHTML = `<a href="${item.trailer}" target="_blank" class="btn btn-primario">▶ Assistir Trailer</a>`;
  } else if (eUsuario) {
    controles.innerHTML = `
      <button type="button" onclick="mudarStatus('${item.id}','want')" class="btn-mini ${item.status === 'want' ? 'btn-primario' : 'btn-secundario'}">Quero Ler</button>
      <button type="button" onclick="mudarStatus('${item.id}','read')" class="btn-mini ${item.status === 'read' ? 'btn-verde' : 'btn-secundario'}">Já Li</button>
    `;
  } else {
    controles.innerHTML = `
      <button type="button" onclick="adicionarLivro(itemAtivo(),'want')" class="btn-mini btn-secundario">+ Quero Ler</button>
      <button type="button" onclick="adicionarLivro(itemAtivo(),'read')" class="btn-mini btn-secundario">+ Já Li</button>
    `;
  }

  const lista = state.comments[item.id] || [];
  $('lista-comentarios').innerHTML = lista.length
    ? lista.map(c => `<div class="comentario-item"><div class="linha-entre"><strong>${esc(c.author)}</strong><span class="texto-suave">${esc(c.date)}</span></div><p style="margin-top:4px;">${esc(c.text)}</p></div>`).join('')
    : '<p class="texto-suave" style="text-align:center;">Nenhum comentário ainda.</p>';
  if (window.lucide) lucide.createIcons();
}

function avaliar(nota) {
  const item = itemAtivo();
  if (!item) return;
  item.rating = nota;
  salvar();
  atualizarDetalhes();
  renderizar();
}

function enviarComentario(e) {
  e.preventDefault();
  const texto = $('input-comentario').value.trim();
  const item = itemAtivo();
  if (!texto || !item) return;
  (state.comments[item.id] ||= []).unshift({ author: state.user?.name || 'Visitante', text: texto, date: new Date().toLocaleDateString('pt-BR') });
  $('input-comentario').value = '';
  salvar();
  atualizarDetalhes();
}

function salvarConta(e) {
  e.preventDefault();
  state.user = { name: $('conta-nome').value.trim(), email: $('conta-email').value.trim() };
  salvar();
  renderizar();
  fecharModal('modal-conta');
  avisar(`Bem-vindo(a), ${state.user.name}!`, true);
}

function sairConta() {
  state.user = null;
  salvar();
  renderizar();
  fecharModal('modal-conta');
}

function abrirLeitura(slot) {
  selecionarSlot(slot);
  const todos = [...state.books, ...CRIADORAS];
  $('opcoes-leitura').innerHTML = todos.map(b => `
    <button type="button" onclick="definirLeitura('${b.id}')" class="opcao-leitura">
      <img src="${esc(b.cover)}" style="width:32px;height:44px;object-fit:cover;border-radius:4px;" />
      <div><p class="texto-negrito">${esc(b.title)}</p><p class="texto-suave">${esc(b.author)}</p></div>
    </button>`).join('');
  abrirModal('modal-leitura');
}

function selecionarSlot(i) {
  state.slot = i;
  $('slot-0').className = `btn largura-total ${i === 0 ? 'btn-primario' : 'btn-secundario'}`;
  $('slot-1').className = `btn largura-total ${i === 1 ? 'btn-primario' : 'btn-secundario'}`;
}

function definirLeitura(id) {
  const livro = [...state.books, ...CRIADORAS].find(b => b.id === id);
  if (!livro) return;
  state.current[state.slot] = { ...livro };
  salvar();
  renderizar();
  fecharModal('modal-leitura');
  avisar('Leitura do momento atualizada!', true);
}

function removerLeitura(slot, e) {
  if (e) e.stopPropagation(); // Evita abrir os detalhes do livro ao clicar no X
  state.current[slot] = null;
  salvar();
  renderizar();
  avisar('Livro removido da leitura atual.');
}

window.addEventListener('DOMContentLoaded', () => {
  try { Object.assign(state, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); } catch {}
  aplicarTema();
  renderizar();

  document.addEventListener('click', e => { if (e.target.classList.contains('fundo')) e.target.classList.add('escondido'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.fundo').forEach(m => m.classList.add('escondido')); });
});