const projects = [
  {id:'novalise', name:'Novalise Control', category:'IA aplicada & agentes', filters:['software','ia'], state:'Em desenvolvimento', tone:'violet', initials:'N', visual:'novalise', desc:'Meu projeto principal de IA aplicada e prioridade atual de desenvolvimento. A proposta é apoiar a evolução dos demais projetos no futuro.', goal:'Estruturar um fluxo de trabalho organizado para desenvolver, pesquisar e validar projetos com colaboração entre agentes especializados.', features:['Estudo de colaboração entre agentes de IA.','Protótipo de painel para organizar atividades de pesquisa, design e desenvolvimento.','Escritório virtual com avatares e estética retrô Y2K.','Experimentos de integração e validação de software.'], progress:'Projeto experimental em desenvolvimento, ainda não publicado como produto. A gestão dos demais projetos está prevista para uma etapa futura, após homologação; essa integração ainda não foi concluída.', tech:['Claude','Python','PostgreSQL','HTML','Automação']},
  {id:'caixapro', name:'CaixaPro', category:'Gestão financeira e automação comercial', filters:['software'], state:'Em homologação', tone:'teal', initials:'CP', visual:'cash', desc:'Sistema desktop de gestão comercial e financeira, desenvolvido para centralizar vendas, recebimentos, cadastro de clientes, cobranças e fluxo de caixa, com foco em automação, segurança e consistência dos dados.', goal:'Organizar as operações de venda e cobrança, reduzir o trabalho manual e manter os registros financeiros acessíveis em mais de um computador.', features:['Cadastro de clientes, vendas, recebimentos e histórico financeiro.','Controle de saldos, créditos e cobranças por WhatsApp.','Importação de planilhas, relatórios, backup e sincronização entre computadores.','Operação desktop com suporte a trabalho offline.'], progress:'A versão v58 encontra-se em homologação, com melhorias de interface e correções em validação. Não é apresentada como uma versão já publicada.', tech:['Python','Django','PostgreSQL','Windows','PyInstaller']},
  {id:'investpro', name:'InvestPro IA', category:'Finanças & tecnologia', filters:['software','ia'], state:'Em homologação', tone:'indigo', initials:'IP', visual:'invest', desc:'Plataforma de organização financeira, educação e acompanhamento do mercado de investimentos.', goal:'Centralizar o planejamento financeiro e facilitar o aprendizado sobre investimentos em uma experiência acessível.', features:['Receitas, despesas, metas, simuladores e acompanhamento de mercado.','Academia com aulas, exercícios e progresso.','Modos de leitura, tema creme, ajustes de fonte e narração local.','Integrações com fontes de dados financeiros previstas e desenvolvidas em etapas.'], progress:'A RC9 foi preparada para revisão e homologação, com foco em acessibilidade e estabilidade.', tech:['Django','JavaScript','PostgreSQL','APIs','Acessibilidade']},
  {id:'closetai', name:'ClosetAI', category:'IA & experiência de usuário', filters:['ia','design'], state:'Protótipo em andamento', tone:'rose', initials:'C', visual:'closet', desc:'Conceito de personal stylist digital para explorar looks, organizar peças e receber sugestões de estilo.', goal:'Criar uma experiência de moda com IA, acessível e interativa, inspirada em jogos de vestir e design retrô.', features:['Organização de peças e composição de looks.','Proposta de provador digital e recomendações de estilo.','Exploração de lojas e opções de compra.','Interface com inspiração Kawaii Pixel Art e Y2K pastel.'], progress:'Em fase de protótipo e evolução da experiência, com fluxos de acesso e sugestões em ajuste.', tech:['IA generativa','UI/UX','Base44','Figma']},
  {id:'ads', name:'Coleção ADS', category:'Educação & design editorial', filters:['educacao','design'], state:'Em revisão', tone:'peach', initials:'A', visual:'ads', desc:'Coleção de apostilas e exercícios para matérias de ADS, com explicações e mapas mentais próprios.', goal:'Organizar conteúdos do curso em materiais fáceis de estudar, com linguagem clara e uma identidade visual acolhedora.', features:['Resumos teóricos com mapas mentais específicos de cada disciplina.','Estrutura de 32 páginas de teoria e 15 de exercícios por disciplina.','Capas, contracapas e estética Kawaii Tech.','Revisão de explicações, recursos didáticos e fontes.'], progress:'Em andamento: coleção de 26 disciplinas, em revisão editorial, pedagógica e técnica; não publicada integralmente.', tech:['Design editorial','Kawaii Tech','Mapas mentais','Educação']},
  {id:'teacher',name:'System Teacher',category:'Educação & IA aplicada',filters:['educacao','software','ia'],state:'Em desenvolvimento',tone:'violet',initials:'ST',visual:'teacher',desc:'Plataforma de aprendizagem personalizada, diagnóstico de lacunas e apoio ao trabalho docente.',goal:'Adaptar atividades e planos de estudo às necessidades de aprendizagem, preservando a supervisão docente.',features:['Diagnóstico de lacunas de aprendizagem.','Planos de estudo e atividades personalizadas.','Acompanhamento docente.','IA opcional, com decisão final do professor.'],progress:'MVP documentado no repositório público, com diagnóstico de aprendizagem, planos de estudo e supervisão docente. O repositório também indica uma demonstração; auditoria e validação continuam pendentes.',tech:['Django','DRF','IA aplicada','Educação']},
  {id:'numerix',name:'Expedição Numerix',category:'Educação & jogos digitais',filters:['educacao','software'],state:'Em desenvolvimento',tone:'teal',initials:'EN',visual:'numerix',desc:'Jogo educativo de matemática para estudantes do 6º ao 9º ano, com desafios progressivos.',goal:'Tornar a prática de matemática mais envolvente com uma aventura por ilhas temáticas.',features:['Ilhas temáticas e desafios progressivos.','Vidas, gemas e ranking.','Foco na qualidade pedagógica e jogabilidade.'],progress:'Projeto em evolução, com desafios progressivos e ranking documentados no repositório público. A revisão de qualidade pedagógica, jogabilidade e privacidade permanece pendente.',tech:['Python','Flask','Educação','Game design']}
];
// Case notes describe the problem, human contribution, and observed development milestones.
const caseStudies = {
 caixapro:{
  problem:'O controle de vendas e recebimentos em operações comerciais exige conciliar quantidades, pagamentos, créditos, cobranças e registros entre computadores.',
  contribution:'Definição das regras comerciais e dos fluxos de atendimento; identificação de problemas no uso real; orientação das melhorias e revisão das telas e resultados com apoio de IA.',
  evidence:'Relatório de homologação v58 e registros de testes do projeto. As imagens atuais ainda não estão disponíveis para inclusão.',
  milestones:[['v57','Galeria de telas para revisão e diagnóstico.'],['v58','Modernização da interface, busca e filtros, registro de vendas, recebimentos e cobrança.'],['Em validação','Homologação e conferência de estabilidade, sem indicar publicação da v58.']]
 },
 investpro:{
  problem:'Organizar as finanças pessoais e aprender conceitos de investimento pode exigir várias ferramentas e conteúdos dispersos.',
  contribution:'Definição do escopo de uso pessoal, revisão de fluxos de aprendizagem, requisitos de leitura acessível e validação das entregas com apoio de IA.',
  evidence:'Capturas reais da RC9, incluindo modo Foco, tema creme e ajustes de leitura; a revisão também registrou testes automatizados de acessibilidade.',
  milestones:[['0.1–0.5','Base do sistema, planejamento financeiro, Academia, renda fixa e acompanhamento de mercado.'],['RC8','Consolidação da Academia e revisão de estabilidade.'],['RC9','Acessibilidade global, modos de estudo e narração local; versão em homologação.']]
 },
 novalise:{
  problem:'Coordenar diferentes tarefas de pesquisa, desenvolvimento, design e qualidade exige papéis claros, revisão e organização do trabalho.',
  contribution:'Definição da estrutura organizacional, especialidades dos agentes, estética do painel e requisitos de controle, segurança e validação. Projeto escolhido como laboratório de aprendizado em IA Aplicada e orquestração multiagente.',
  evidence:'Ilustração conceitual do projeto de estudo. O protótipo permanece em desenvolvimento.',
  milestones:[['Painel inicial','Estrutura de coordenação, especialidades e identidade retrô.'],['v3.1','Protótipo visual de colaboração entre agentes de IA.'],['Próxima etapa','Revisão do protótipo e avaliação de resultados.']]
 },
 closetai:{
  problem:'Organizar peças e imaginar combinações de roupas pode ser mais fácil com uma experiência visual e interativa.',
  contribution:'Definição da direção de arte Y2K/Kawaii, dos fluxos de personal stylist, da comparação de looks e das necessidades de melhoria da interface.',
  evidence:'Prévia original do protótipo v2.0, com seleção de ocasião e composição visual de peças.',
  demo:'https://ai-personal-stylist-63e76206.base44.app',
  milestones:[['Conceito','Personal stylist com apoio de IA e organização de looks.'],['v2.0','Direção visual retrô, prototipagem de interface e opções de estilo.'],['Em evolução','Ajustes de acesso e expansão de possibilidades de lojas.']]
 },
 teacher:{problem:'Identificar lacunas e adaptar atividades ao ritmo de cada estudante.',contribution:'Organização de requisitos de aprendizagem personalizada e supervisão humana.',evidence:'Repositório público documenta o MVP, capturas e uma demonstração; a auditoria ainda está pendente.',repo:'https://github.com/leticiabsouza09/system-teacher',milestones:[['Proposta','Diagnóstico e aprendizagem personalizada.'],['MVP documentado','Ferramentas de apoio docente, diagnóstico, planos de estudo e demonstração indicada no repositório.'],['Próxima etapa','Auditoria e validação.']]},
 numerix:{problem:'Praticar matemática de forma progressiva e envolvente.',contribution:'Definição do projeto educativo para revisão pedagógica e técnica.',evidence:'Repositório público disponível para consulta; auditoria ainda pendente.',repo:'https://github.com/leticiabsouza09/expedicao-numerix',milestones:[['Proposta','Aventura matemática por ilhas.'],['Desenvolvimento documentado','Desafios progressivos, elementos de jogo e ranking.'],['Próxima etapa','Auditoria da jogabilidade e qualidade pedagógica.']]},
 ads:{
  problem:'Estudar conteúdos de ADS exige materiais claros, organizados por disciplina e com exemplos que ajudem na compreensão.',
  contribution:'Organização da estrutura dos materiais, definição da identidade Kawaii Tech, revisão de conteúdo e solicitação de explicações e mapas mentais específicos.',
  evidence:'Capa e página interna reais de Lógica de Programação; os demais materiais seguem em revisão.',
  milestones:[['Direção editorial','Identidade Kawaii Tech e estrutura por disciplina.'],['Formato','32 páginas de teoria e 15 páginas de exercícios, em materiais separados.'],['Em revisão','Conferência de explicações, mapas mentais e fontes.']]
 }
};

// Additional case-study perspectives: distinct from implementation and validation claims.
const caseNotes = {
  "caixapro": {
    "approach": "IA como apoio à pesquisa, à especificação e à revisão de alternativas técnicas. As regras de negócio e a validação dos resultados ficam sob responsabilidade humana.",
    "challenge": "Manter os registros consistentes quando a conexão falha e evitar que problemas de sincronização impeçam o uso do sistema.",
    "learning": "Separar operação local e sincronização ajuda a pensar em continuidade de uso; fluxos financeiros precisam de testes de consistência.",
    "next": "Concluir a homologação e conferir os fluxos de venda, recebimento e sincronização."
  },
  "investpro": {
    "approach": "Apoio de ferramentas de IA no desenvolvimento e na revisão, sem apresentar recomendações financeiras automáticas como garantias de resultado.",
    "challenge": "Conciliar informações financeiras, conteúdo educacional e acessibilidade em uma mesma experiência.",
    "learning": "Acessibilidade é um requisito funcional: leitura, navegação e retomada dos estudos precisam ser avaliadas junto com os cálculos.",
    "next": "Validar a RC9 e conferir os fluxos de estudo, persistência e acessibilidade."
  },
  "novalise": {
    "approach": "Estudo de IA aplicada à organização do trabalho e à colaboração em projetos, com supervisão humana.",
    "challenge": "Explorar uma forma de organizar tarefas de pesquisa, desenvolvimento e revisão.",
    "learning": "Definir objetivos e critérios de qualidade antes de avaliar resultados gerados por IA.",
    "next": "Concluir a revisão e homologação do projeto antes de iniciar a atuação nos demais projetos."
  },
  "closetai": {
    "approach": "A proposta explora IA generativa como apoio à composição de looks e personalização, em uma interface visual interativa.",
    "challenge": "Tornar a organização de peças e as sugestões de estilo simples e intuitivas.",
    "learning": "Uma interface visual precisa equilibrar identidade estética e facilidade de uso.",
    "next": "Revisar os fluxos de acesso, as sugestões de estilo e a experiência do protótipo."
  },
  "teacher": {
    "approach": "O MVP documenta diagnóstico de lacunas, adaptação de atividades e apoio ao professor. A IA é opcional, e a decisão pedagógica permanece humana.",
    "challenge": "Adaptar atividades às necessidades do aluno sem substituir a avaliação do professor nem afirmar resultados que os dados não sustentam.",
    "learning": "A formação em Pedagogia ajuda a definir requisitos de aprendizagem; recomendações precisam ser explicáveis e avaliadas pelo docente.",
    "next": "Realizar auditoria técnica e pedagógica, incluindo a qualidade das atividades e a privacidade dos dados."
  },
  "numerix": {
    "approach": "O projeto explora gamificação e desenvolvimento web aplicados à educação. Não há confirmação de IA integrada à jogabilidade.",
    "challenge": "Organizar desafios matemáticos adequados à série e à dificuldade, com uma progressão motivadora.",
    "learning": "Uma experiência educativa precisa ser divertida sem abrir mão da correção matemática e da privacidade.",
    "next": "Revisar conteúdo, progressão, jogabilidade e privacidade do ranking."
  },
  "ads": {
    "approach": "Ferramentas de IA apoiam a elaboração e revisão de materiais. Explicações, exemplos e fontes precisam ser conferidos.",
    "challenge": "Manter a consistência visual e pedagógica entre disciplinas sem repetir os mesmos mapas mentais.",
    "learning": "Uma estrutura editorial padronizada facilita a revisão, enquanto exercícios e ilustrações devem refletir cada conteúdo.",
    "next": "Concluir a revisão editorial, pedagógica e técnica antes de publicar a coleção integral."
  }
};

// Images come from the user's original project files, not the concept artwork.
const projectImages={
 teacher:{"source":"Capturas do repositório público do System Teacher, referentes ao ambiente de demonstração. Os nomes e registros exibidos são dados de demonstração; as telas não representam validação pedagógica.","images":[{"src":"https://raw.githubusercontent.com/leticiabsouza09/system-teacher/main/docs/screenshots/dashboard_professor.png","title":"Painel de acompanhamento docente","alt":"Painel de demonstração do professor, com diagnósticos pendentes e ações de aprovação."},{"src":"https://raw.githubusercontent.com/leticiabsouza09/system-teacher/main/docs/screenshots/grid_minhas_turmas.png","title":"Gerenciamento de turmas","alt":"Tela de demonstração de gerenciamento de turma e seleção de disciplina."}]},
 numerix:{source:'Capturas reais ainda não incluídas; consulte o repositório público.',images:[]},
 caixapro:{source:'As capturas da v58 ainda não estão disponíveis no portfólio.',images:[]},
 investpro:{source:'Capturas originais da revisão visual e dos testes do InvestPro IA 1.0 RC9, em homologação. Os valores do painel são dados de teste.',images:[
 {src:'screens/investpro-inicio-rc9.png',title:'Visão geral',alt:'Tela real da visão geral do InvestPro IA RC9, com guia, indicadores financeiros, metas e dados sintéticos de regressão.'},
 {src:'screens/investpro-foco-creme-rc9.png',title:'Academia – modo Foco',alt:'Tela real da Academia InvestPro RC9 em modo Foco, com tema creme e progresso por etapa.'},
 {src:'screens/investpro-academia-simplificada-rc9.png',title:'Academia – exercícios',alt:'Tela real de exercícios e conteúdo complementar no modo Simplificado da Academia InvestPro RC9.'},
 {src:'screens/investpro-acessibilidade-rc9.png',title:'Leitura e acessibilidade',alt:'Tela real de ajustes de acessibilidade do InvestPro IA RC9, com OpenDyslexic, espaçamento amplo, tema creme e régua de leitura.'}
 ]},
 novalise:{source:'A capa do projeto é uma ilustração conceitual.',images:[]},
 closetai:{source:'Imagem da prévia da interface ClosetAI v2.0; protótipo em evolução.',images:[
 {src:'screens/closetai-v2-previa.png',title:'Montar meu look',alt:'Prévia original do ClosetAI v2.0, com seletor de ocasião e quatro peças de moda ilustradas.'}
 ]},
 ads:{source:'Páginas da apostila original Lógica de Programação da coleção ADS.',images:[
 {src:'screens/ads-logica-capa.png',title:'Capa da apostila',alt:'Capa da apostila de Lógica de Programação, com a identidade ilustrada Kawaii Tech.'},
 {src:'screens/ads-logica-pagina.png',title:'Exemplo de página interna',alt:'Página da apostila sobre operações e constantes, com esquema visual e tabela de exemplos.'}
 ]}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const visual = p => '<div class="art-tile art-'+esc(p.visual)+'" aria-hidden="true"></div>';
const grid=document.getElementById('projectGrid');
let activeFilter='all';
function render(){
 const list=projects.filter(p=>activeFilter==='all'||p.filters.includes(activeFilter));
 document.getElementById('count').textContent=list.length+' '+(list.length===1?'projeto':'projetos');
 grid.innerHTML=list.map(p=>'<article class="project-card frame"><div class="project-title"><span class="corner-star" aria-hidden="true">✦</span><h3>'+esc(p.name)+'</h3><span class="corner-star" aria-hidden="true">✦</span></div><button type="button" class="project-visual '+p.tone+'" data-project="'+p.id+'" aria-label="Conhecer '+esc(p.name)+'">'+visual(p)+'<span class="concept-label">Ilustração conceitual</span></button><div class="card-body"><div class="card-top"><span class="category">'+esc(p.category)+'</span><span class="state"><i></i>'+esc(p.state)+'</span></div><p>'+esc(p.desc)+'</p><div class="card-bottom"><div class="tags">'+p.tech.slice(0,2).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><button type="button" class="retro-btn details-btn" data-project="'+p.id+'">Estudo de caso</button></div></div></article>').join('');
}
render();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(el=>{const selected=el===b;el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected));});render();}));
const dialog=document.getElementById('projectDialog');
let lastFocus=null,activeGalleryId=null,activeImage=0;
function galleryMarkup(p){
 const g=projectImages[p.id]; if(!g)return '';
 if(!g.images.length)return '<section class="real-gallery" aria-labelledby="galleryTitle"><div class="real-gallery-heading"><h3 id="galleryTitle">Imagens do projeto</h3></div><p class="gallery-source">'+esc(g.source)+'</p></section>';
 const item=g.images[0];
 return '<section class="real-gallery" aria-labelledby="galleryTitle"><div class="real-gallery-heading"><h3 id="galleryTitle">Imagens do projeto</h3><span class="image-count" id="imageCount">1 / '+g.images.length+'</span></div><figure class="real-figure"><a class="real-image-link" id="realImageLink" href="'+esc(item.src)+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagem em tamanho real: '+esc(item.title)+'"><img id="realImage" src="'+esc(item.src)+'" alt="'+esc(item.alt)+'"></a><figcaption><strong id="imageTitle">'+esc(item.title)+'</strong><a class="full-size-link" id="fullSizeLink" href="'+esc(item.src)+'" target="_blank" rel="noopener noreferrer">Ampliar imagem</a></figcaption></figure>'+(g.images.length>1?'<div class="gallery-tabs" role="group" aria-label="Selecionar imagem">'+g.images.map((img,i)=>'<button class="gallery-tab retro-btn'+(i===0?' selected':'')+'" type="button" data-image-index="'+i+'" aria-pressed="'+String(i===0)+'">'+esc(img.title)+'</button>').join('')+'</div>':'')+'<p class="gallery-source">'+esc(g.source)+'</p></section>';
}
function selectImage(index){
 const gallery=projectImages[activeGalleryId];if(!gallery||!gallery.images[index])return;
 activeImage=index;const item=gallery.images[index];
 const img=document.getElementById('realImage'),link=document.getElementById('realImageLink');
 img.src=item.src;img.alt=item.alt;link.href=item.src;link.setAttribute('aria-label','Abrir imagem em tamanho real: '+item.title);
 document.getElementById('fullSizeLink').href=item.src;
 document.getElementById('imageTitle').textContent=item.title;
 document.getElementById('imageCount').textContent=(index+1)+' / '+gallery.images.length;
 dialog.querySelectorAll('[data-image-index]').forEach(b=>{const selected=Number(b.dataset.imageIndex)===index;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});
}
function caseMarkup(p){
 const c=caseStudies[p.id];if(!c)return '';const n=caseNotes[p.id];
 return '<section class="case-study"><h3>O desafio</h3><p>'+esc(c.problem)+'</p><h3>O que busquei resolver</h3><p>'+esc(p.goal)+'</p><h3>Minha contribuição</h3><p>'+esc(c.contribution)+'</p><h3>Principais soluções e propostas</h3><ul>'+p.features.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'+(n?'<h3>Papel da IA e abordagem</h3><p>'+esc(n.approach)+'</p><h3>Desafio técnico ou pedagógico</h3><p>'+esc(n.challenge)+'</p><h3>Aprendizados e critérios de qualidade</h3><p>'+esc(n.learning)+'</p>':'')+'<h3>Evolução do projeto</h3><ol class="case-timeline">'+c.milestones.map(([version,description])=>'<li><strong>'+esc(version)+'</strong><p>'+esc(description)+'</p></li>').join('')+'</ol><div class="evidence-note"><h3>Evidências e validação</h3><p>'+esc(c.evidence)+'</p>'+(c.demo?'<div class="demo-access"><a class="retro-btn primary" href="'+esc(c.demo)+'" target="_blank" rel="noopener noreferrer">Visitar protótipo</a><span>O acesso externo pode exigir login e ainda está em ajuste.</span></div>':'')+(c.repo?'<div class="demo-access"><a class="retro-btn primary" href="'+esc(c.repo)+'" target="_blank" rel="noopener noreferrer">Ver repositório público</a></div>':'')+'</div><h3>Estágio atual</h3><p>'+esc(p.progress)+'</p>'+(n?'<h3>Próximo passo</h3><p>'+esc(n.next)+'</p>':'')+'<h3>Tecnologias e áreas</h3><div class="tags">'+p.tech.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></section>';
}
function openProject(id){
 const p=projects.find(x=>x.id===id);if(!p)return;
 lastFocus=document.activeElement;activeGalleryId=id;activeImage=0;
 document.getElementById('dialogContent').innerHTML='<div class="dialog-body"><div class="dialog-head"><div class="card-top"><span class="category">'+esc(p.category)+'</span><span class="state"><i></i>'+esc(p.state)+'</span></div><h2 id="dialogTitle">'+esc(p.name)+'</h2><p class="dialog-desc">'+esc(p.desc)+'</p></div>'+galleryMarkup(p)+caseMarkup(p)+'</div>';
 dialog.showModal();dialog.scrollTop=0;document.body.classList.add('dialog-open');dialog.querySelector('.close-btn').focus();
}
dialog.addEventListener('click',e=>{const b=e.target.closest('[data-image-index]');if(b)selectImage(Number(b.dataset.imageIndex));});
document.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)openProject(b.dataset.project);});
dialog.querySelector('.close-btn').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastFocus?.focus();});
const toggle=document.getElementById('themeToggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;const dark=theme==='dark';toggle.querySelector('.theme-symbol').textContent=dark?'☾':'☀';document.getElementById('themeText').textContent=dark?'Modo noite':'Modo amanhecer';toggle.setAttribute('aria-label',dark?'Ativar modo amanhecer':'Ativar modo noite');try{localStorage.setItem('portfolio-lofi-theme',theme);}catch{}}
let savedTheme;try{savedTheme=localStorage.getItem('portfolio-lofi-theme');}catch{}setTheme(savedTheme==='light'?'light':'dark');
toggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const menu=document.getElementById('menuToggle'),nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('open');}
menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');nav.classList.add('open');}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.querySelectorAll('a').forEach(x=>x.classList.toggle('active',x===a));}));
