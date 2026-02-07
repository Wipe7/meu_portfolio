// ========================================
// CONFIGURAÇÃO
// ========================================

// IMPORTANTE: Coloque seu número de WhatsApp aqui (com DDI + DDD, sem espaços)
// Exemplo: 5531999887766 (55 = Brasil, 31 = DDD, 999887766 = número)
const WHATSAPP_NUMBER = '5531999999999'; // ⚠️ ALTERE AQUI!

// Mensagens personalizadas para cada botão
const MENSAGENS = {
  topo: 'Olá! Vi seu portfólio e gostaria de conversar sobre um projeto.',
  hero: 'Oi! Tenho interesse nos seus serviços de desenvolvimento web.',
  contato: 'Oi William! Quero fazer um orçamento sem compromisso.',
  mobile: 'Oi! Vim pelo menu mobile e gostaria de saber mais.'
};

// ========================================
// MENU HAMBURGUER
// ========================================

function inicializarMenuHamburguer() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  if (!hamburger || !mobileMenu) return;
  
  // Toggle menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevenir scroll quando menu aberto
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });
  
  // Fechar menu ao clicar em link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Fechar menu ao clicar fora
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// ========================================
// WHATSAPP - Configuração de botões
// ========================================

function inicializarWhatsApp() {
  // Botão do topo
  document.getElementById('btnWppTop')?.addEventListener('click', (e) => {
    e.preventDefault();
    abrirWhatsApp(MENSAGENS.topo);
  });

  // Botão do hero
  document.getElementById('btnWppHero')?.addEventListener('click', (e) => {
    e.preventDefault();
    abrirWhatsApp(MENSAGENS.hero);
  });

  // Botão do contato
  document.getElementById('btnWppContato')?.addEventListener('click', (e) => {
    e.preventDefault();
    abrirWhatsApp(MENSAGENS.contato);
  });
  
  // Botão mobile
  document.getElementById('btnWppMobile')?.addEventListener('click', (e) => {
    e.preventDefault();
    abrirWhatsApp(MENSAGENS.mobile);
  });
  
  // Botão CTA
  document.getElementById('btnWppCTA')?.addEventListener('click', (e) => {
    e.preventDefault();
    abrirWhatsApp(MENSAGENS.contato);
  });
}

function abrirWhatsApp(mensagem) {
  const mensagemCodificada = encodeURIComponent(mensagem);
  const url = `https://wa.me/${5531995209710}?text=${mensagemCodificada}`;
  window.open(url, '_blank');
}

// ========================================
// CALCULADORA ROI
// ========================================

function calcularROI() {
  // Pegar valores dos inputs
  const visitantes = parseFloat(document.getElementById('visitantes').value) || 0;
  const conversaoAtual = parseFloat(document.getElementById('conversao').value) || 0;
  const ticketMedio = parseFloat(document.getElementById('ticket').value) || 0;

  // Validação básica
  if (visitantes === 0 || conversaoAtual === 0 || ticketMedio === 0) {
    alert('⚠️ Preencha todos os campos para calcular!');
    return;
  }

  // Cálculos - Situação ATUAL
  const vendasAtuais = (visitantes * conversaoAtual) / 100;
  const faturamentoAtual = vendasAtuais * ticketMedio;

  // Cálculos - Situação com SITE OTIMIZADO (dobrando conversão)
  const conversaoNova = conversaoAtual * 2;
  const vendasNovas = (visitantes * conversaoNova) / 100;
  const faturamentoPotencial = vendasNovas * ticketMedio;

  // Ganho mensal e anual
  const ganhoMensal = faturamentoPotencial - faturamentoAtual;
  const ganhoAnual = ganhoMensal * 12;

  // Exibir resultados formatados
  document.getElementById('fatAtual').textContent = formatarMoeda(faturamentoAtual);
  document.getElementById('fatPotencial').textContent = formatarMoeda(faturamentoPotencial);
  
  // Detalhes de vendas
  document.getElementById('vendasAtuais').textContent = 
    `${Math.round(vendasAtuais)} vendas/mês (${conversaoAtual}% de conversão)`;
  document.getElementById('vendasPotencial').textContent = 
    `${Math.round(vendasNovas)} vendas/mês (${conversaoNova}% de conversão)`;
  
  // Ganho mensal e anual
  document.getElementById('ganhoMensal').textContent = formatarMoeda(ganhoMensal);
  document.getElementById('ganhoAnual').textContent = 
    `Isso é ${formatarMoeda(ganhoAnual)} por ano! 🚀`;

  // Insight personalizado baseado no ganho
  let insight = '';
  const investimentoSite = 1500; // valor médio de um site
  const mesesRetorno = investimentoSite / ganhoMensal;
  
  if (ganhoMensal > 5000) {
    insight = `🔥 <strong>EXCELENTE POTENCIAL!</strong> Com ${formatarMoeda(ganhoMensal)}/mês a mais, um investimento de R$ 800-2.000 em um site se paga em ${Math.ceil(mesesRetorno)} ${mesesRetorno > 1 ? 'meses' : 'mês'}. Depois disso é lucro puro!`;
  } else if (ganhoMensal > 2000) {
    insight = `✨ <strong>ÓTIMO RETORNO!</strong> Aumentando ${formatarMoeda(ganhoMensal)}/mês, o site se paga rapidinho e ainda economiza seu tempo respondendo mensagens.`;
  } else if (ganhoMensal > 500) {
    insight = `💡 <strong>VALE A PENA!</strong> ${formatarMoeda(ganhoMensal)}/mês pode parecer pouco, mas são ${formatarMoeda(ganhoAnual)}/ano. Além disso, um site profissional passa credibilidade e economiza SEU tempo.`;
  } else {
    insight = `📈 <strong>TODO COMEÇO É ASSIM!</strong> Mesmo com ganhos menores agora, um site profissional facilita o crescimento. Conforme você escala, os resultados multiplicam. E você economiza MUITO tempo que gasta respondendo mensagens.`;
  }

  document.getElementById('insight').innerHTML = insight;

  // Mostrar resultado com animação
  const resultDiv = document.getElementById('calcResult');
  resultDiv.style.display = 'block';
  
  // Scroll suave até o resultado
  setTimeout(() => {
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(valor);
}

// ========================================
// FAQ - Accordion
// ========================================

function toggleFaq(botao) {
  const item = botao.parentElement;
  const jaEstaAberto = item.classList.contains('active');

  // Fechar todos
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('active');
  });

  // Abrir o clicado (se não estava aberto)
  if (!jaEstaAberto) {
    item.classList.add('active');
  }
}

// ========================================
// ANIMAÇÕES NA ROLAGEM
// ========================================

function observarElementos() {
  const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observar cards de serviços e projetos
  document.querySelectorAll('.service-card, .project-card, .process-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observador.observe(el);
  });
}

// ========================================
// SMOOTH SCROLL para links âncora
// ========================================

function inicializarSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      // Não aplicar em botões do WhatsApp
      if (this.id && this.id.includes('btnWpp')) return;
      
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80; // 80px = altura do header
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========================================
// ATUALIZAR ANO NO FOOTER
// ========================================

function atualizarAno() {
  const anoAtual = new Date().getFullYear();
  const elementoAno = document.getElementById('year');
  if (elementoAno) {
    elementoAno.textContent = anoAtual;
  }
}

// ========================================
// NAVBAR - Efeito de scroll
// ========================================

function inicializarNavbar() {
  let ultimoScroll = 0;
  const navbar = document.querySelector('.topbar');

  window.addEventListener('scroll', () => {
    const scrollAtual = window.pageYOffset;

    // Adiciona sombra quando rola
    if (scrollAtual > 50) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    ultimoScroll = scrollAtual;
  });
}

// ========================================
// PRELOADER (Opcional - deixar comentado se não usar)
// ========================================

/*
function inicializarPreloader() {
  window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 300);
    }
  });
}
*/

// ========================================
// ANALYTICS (Para adicionar depois)
// ========================================

function trackEvent(categoria, acao, label) {
  // Implementar Google Analytics ou outra ferramenta depois
  console.log('Evento:', categoria, acao, label);
  
  // Exemplo com Google Analytics (quando configurar):
  // gtag('event', acao, {
  //   'event_category': categoria,
  //   'event_label': label
  // });
}

// ========================================
// EASTER EGG (Opcional - apenas por diversão)
// ========================================

function inicializarEasterEgg() {
  let cliques = 0;
  const brandIcon = document.querySelector('.brand-icon');
  
  if (brandIcon) {
    brandIcon.addEventListener('click', () => {
      cliques++;
      
      if (cliques === 5) {
        alert('🎉 Você encontrou o easter egg! Envie "ENCONTREI O CÓDIGO" no WhatsApp e ganhe 10% de desconto!');
        cliques = 0;
      }
    });
  }
}

// ========================================
// INICIALIZAÇÃO PRINCIPAL
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Portfolio carregado com sucesso!');
  
  // Inicializar todas as funcionalidades
  inicializarMenuHamburguer();
  inicializarWhatsApp();
  inicializarSmoothScroll();
  inicializarNavbar();
  observarElementos();
  atualizarAno();
  inicializarEasterEgg(); // Remover se não quiser o easter egg
  
  // Fazer a calculadora global para ser acessada no HTML
  window.calcularROI = calcularROI;
  window.toggleFaq = toggleFaq;
  
  console.log('⚠️ LEMBRE-SE: Altere o número do WhatsApp na linha 7!');
});

// ========================================
// UTILIDADES EXTRAS
// ========================================

// Copiar para clipboard (útil para futuros recursos)
function copiarTexto(texto) {
  navigator.clipboard.writeText(texto).then(() => {
    console.log('Texto copiado!');
  });
}

// Detectar dispositivo móvel
function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Fazer uma animação de confete (se quiser adicionar em algum CTA)
/*
function confete() {
  // Implementar com biblioteca tipo canvas-confetti
  console.log('🎊 Confete!');
}
*/

// ========================================
// DEMONSTRAÇÕES INTERATIVAS
// ========================================

// 1. RELÓGIO MUNDIAL
function atualizarRelogios() {
  const agora = new Date();
  
  // Brasil (UTC-3)
  const brasil = new Date(agora.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  document.getElementById('clockBrasil').textContent = brasil.toLocaleTimeString('pt-BR');
  document.getElementById('dateBrasil').textContent = brasil.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  
  // Nova York (UTC-5)
  const ny = new Date(agora.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  document.getElementById('clockNY').textContent = ny.toLocaleTimeString('pt-BR');
  document.getElementById('dateNY').textContent = ny.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  
  // Londres (UTC+0)
  const london = new Date(agora.toLocaleString('en-US', { timeZone: 'Europe/London' }));
  document.getElementById('clockLondon').textContent = london.toLocaleTimeString('pt-BR');
  document.getElementById('dateLondon').textContent = london.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  
  // Tóquio (UTC+9)
  const tokyo = new Date(agora.toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }));
  document.getElementById('clockTokyo').textContent = tokyo.toLocaleTimeString('pt-BR');
  document.getElementById('dateTokyo').textContent = tokyo.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
}

// Atualizar relógios a cada segundo
setInterval(atualizarRelogios, 1000);
atualizarRelogios(); // Executar imediatamente

// 2. GITHUB API
async function buscarGitHub() {
  console.log('🔍 Função buscarGitHub chamada!');
  
  const username = document.getElementById('githubUsername').value.trim();
  const resultDiv = document.getElementById('githubResult');
  const errorDiv = document.getElementById('githubError');
  
  console.log('👤 Usuário digitado:', username);
  
  if (!username) {
    alert('Digite um usuário do GitHub!');
    return;
  }
  
  // Mostrar loading
  resultDiv.style.display = 'none';
  errorDiv.style.display = 'none';
  
  try {
    console.log('📡 Fazendo requisição para API do GitHub...');
    const response = await fetch(`https://api.github.com/users/${username}`);
    
    console.log('📊 Status da resposta:', response.status);
    
    if (!response.ok) {
      throw new Error('Usuário não encontrado');
    }
    
    const data = await response.json();
    console.log('✅ Dados recebidos:', data);
    
    // Atualizar elementos
    const avatarImg = document.getElementById('githubAvatar');
    const nameEl = document.getElementById('githubName');
    const bioEl = document.getElementById('githubBio');
    const reposEl = document.getElementById('githubRepos');
    const followersEl = document.getElementById('githubFollowers');
    
    if (avatarImg) avatarImg.src = data.avatar_url;
    if (nameEl) nameEl.textContent = data.name || data.login;
    if (bioEl) bioEl.textContent = data.bio || 'Sem bio';
    if (reposEl) reposEl.textContent = data.public_repos;
    if (followersEl) followersEl.textContent = data.followers;
    
    resultDiv.style.display = 'flex';
    errorDiv.style.display = 'none';
    
    console.log('✅ Resultado exibido com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro ao buscar usuário:', error);
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'block';
  }
}

// Garantir que a função esteja disponível globalmente
if (typeof window !== 'undefined') {
  window.buscarGitHub = buscarGitHub;
  console.log('✅ Função buscarGitHub registrada globalmente');
}

// Enter no input do GitHub
document.addEventListener('DOMContentLoaded', () => {
  const githubInput = document.getElementById('githubUsername');
  if (githubInput) {
    console.log('✅ Input do GitHub encontrado');
    githubInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        console.log('⌨️ Enter pressionado no input');
        buscarGitHub();
      }
    });
  } else {
    console.warn('⚠️ Input githubUsername não encontrado no DOM');
  }
});

// 3. CLIMA (OpenWeatherMap API)
async function buscarClima() {
  const resultDiv = document.getElementById('weatherResult');
  const errorDiv = document.getElementById('weatherError');
  
  // Coordenadas de Sete Lagoas, MG
  const lat = -19.4658;
  const lon = -44.2467;
  
  // API Key pública (substituir por uma sua se quiser)
  const API_KEY = '3d78b2a8c5f34e8f88f8f8f8f8f8f8f8'; // Esta é fake, use uma real
  
  try {
    // NOTA: Esta API precisa de uma chave real. Para demonstração, vamos simular
    // Para usar de verdade: https://openweathermap.org/api
    
    // Simulação de dados (remova quando tiver API key real)
    const dadosSimulados = {
      temp: 28,
      desc: 'céu limpo',
      icon: '☀️',
      wind: 12,
      humidity: 65
    };
    
    // Com API real seria:
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`);
    // const data = await response.json();
    
    // Mostrar resultado (usando dados simulados)
    document.getElementById('weatherIcon').textContent = dadosSimulados.icon;
    document.getElementById('weatherTemp').textContent = `${dadosSimulados.temp}°C`;
    document.getElementById('weatherDesc').textContent = dadosSimulados.desc;
    document.getElementById('weatherWind').textContent = `${dadosSimulados.wind} km/h`;
    document.getElementById('weatherHumidity').textContent = `${dadosSimulados.humidity}%`;
    
    resultDiv.style.display = 'block';
    errorDiv.style.display = 'none';
    
  } catch (error) {
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'block';
  }
}

// 4. TERMINAL INTERATIVO
const comandosTerminal = {
  help: `Comandos disponíveis:
  help     - Mostra esta ajuda
  about    - Sobre mim
  skills   - Minhas habilidades
  contact  - Informações de contato
  projects - Meus projetos
  clear    - Limpa o terminal`,
  
  about: `William Peixoto - Desenvolvedor Web
Focado em criar sites que convertem visitantes em clientes.
Especializado em React, Node.js, Python e automações.`,
  
  skills: `Minhas principais habilidades:
• Frontend: React, HTML, CSS, JavaScript
• Backend: Node.js, Python
• Banco de Dados: MySQL, MongoDB
• Ferramentas: Git, VS Code, Figma
• Automações e integrações de APIs`,
  
  contact: `📧 Email: contato@williampeixoto.dev
📱 WhatsApp: (31) 99999-9999
🌐 GitHub: github.com/williampeixoto
📍 Sete Lagoas, MG`,
  
  projects: `Projetos recentes:
1. Catálogo online para loja de roupas
2. Sistema de agendamento para barbearia
3. Automação CNC com Python
4. Cartão digital para sommelier

Digite o número do projeto para saber mais!`
};

function executarComandoTerminal(comando) {
  const terminalBody = document.getElementById('terminalBody');
  const input = document.getElementById('terminalInput');
  
  // Adicionar linha com o comando
  const cmdLine = document.createElement('div');
  cmdLine.className = 'terminal-line';
  cmdLine.innerHTML = `
    <span class="terminal-prompt">william@portfolio:~$</span>
    <span class="terminal-text">${comando}</span>
  `;
  terminalBody.appendChild(cmdLine);
  
  // Executar comando
  const cmd = comando.trim().toLowerCase();
  
  if (cmd === 'clear') {
    terminalBody.innerHTML = `
      <div class="terminal-line">
        <span class="terminal-prompt">william@portfolio:~$</span>
        <span class="terminal-text">Digite 'help' para ver comandos</span>
      </div>
    `;
  } else if (comandosTerminal[cmd]) {
    const resultLine = document.createElement('div');
    resultLine.className = 'terminal-line';
    resultLine.innerHTML = `<span class="terminal-text">${comandosTerminal[cmd].replace(/\n/g, '<br>')}</span>`;
    terminalBody.appendChild(resultLine);
  } else if (cmd !== '') {
    const errorLine = document.createElement('div');
    errorLine.className = 'terminal-line';
    errorLine.innerHTML = `<span class="terminal-text" style="color: #ff5f56;">Comando não encontrado: ${cmd}. Digite 'help' para ver comandos disponíveis.</span>`;
    terminalBody.appendChild(errorLine);
  }
  
  // Limpar input
  input.value = '';
  
  // Scroll para o final
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

// Enter no terminal
document.addEventListener('DOMContentLoaded', () => {
  const terminalInput = document.getElementById('terminalInput');
  if (terminalInput) {
    terminalInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        executarComandoTerminal(e.target.value);
      }
    });
  }
});

// 5. GERADOR DE SENHAS
function gerarSenha() {
  const length = parseInt(document.getElementById('passLength').value);
  const useUpper = document.getElementById('passUpper').checked;
  const useLower = document.getElementById('passLower').checked;
  const useNumbers = document.getElementById('passNumbers').checked;
  const useSymbols = document.getElementById('passSymbols').checked;
  
  if (!useUpper && !useLower && !useNumbers && !useSymbols) {
    alert('Selecione pelo menos uma opção!');
    return;
  }
  
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  let chars = '';
  if (useUpper) chars += upper;
  if (useLower) chars += lower;
  if (useNumbers) chars += numbers;
  if (useSymbols) chars += symbols;
  
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  document.getElementById('passwordDisplay').textContent = password;
}

function copiarSenha() {
  const senha = document.getElementById('passwordDisplay').textContent;
  
  if (senha === 'Clique para gerar') {
    alert('Gere uma senha primeiro!');
    return;
  }
  
  navigator.clipboard.writeText(senha).then(() => {
    const copiedDiv = document.getElementById('passwordCopied');
    copiedDiv.style.display = 'block';
    
    setTimeout(() => {
      copiedDiv.style.display = 'none';
    }, 2000);
  });
}

// 6. CONVERSOR DE MOEDAS
async function converterMoeda() {
  const from = document.getElementById('currencyFrom').value;
  const to = document.getElementById('currencyTo').value;
  const amount = parseFloat(document.getElementById('currencyAmount').value);
  
  if (!amount || amount <= 0) {
    alert('Digite um valor válido!');
    return;
  }
  
  try {
    // API grátis: https://exchangerate-api.com
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await response.json();
    
    const rate = data.rates[to];
    const result = (amount * rate).toFixed(2);
    
    document.getElementById('currencyResult').textContent = `${result} ${to}`;
    document.getElementById('rateValue').textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
    document.getElementById('currencyRate').style.display = 'block';
    
  } catch (error) {
    alert('Erro ao buscar cotação. Tente novamente!');
  }
}

// Fazer funções globais
window.buscarGitHub = buscarGitHub;
window.buscarClima = buscarClima;
window.gerarSenha = gerarSenha;
window.copiarSenha = copiarSenha;
window.converterMoeda = converterMoeda;

