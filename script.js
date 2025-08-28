// Array de serviços - dados completos e pré-definidos
const servicos = [
    {
        id: 1,
        nome: "Trocar Lâmpada",
        descricao: "Troca de lâmpadas em residências e estabelecimentos comerciais com segurança e eficiência.",
        categoria: "eletrica",
        icone: "fas fa-lightbulb",
        imagem: "images/trocar-lampada.png",
        preco: 45.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 9
    },
    {
        id: 2,
        nome: "Instalar Prateleira",
        descricao: "Instalação de prateleiras de diversos tamanhos e materiais em qualquer cômodo da casa.",
        categoria: "montagem",
        icone: "fas fa-layer-group",
        imagem: "images/instalar-prateleira.png",
        preco: 85.00,
        precoOriginal: 110.00,
        promocao: true,
        popularidade: 8
    },
    {
        id: 3,
        nome: "Montagem de Móveis",
        descricao: "Montagem completa de móveis novos: guarda-roupas, estantes, camas, mesas e muito mais.",
        categoria: "montagem",
        icone: "fas fa-couch",
        imagem: "images/montagem-moveis.png",
        preco: 120.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 10
    },
    {
        id: 4,
        nome: "Pintura de Parede",
        descricao: "Pintura profissional de paredes internas e externas com materiais de qualidade.",
        categoria: "pintura",
        icone: "fas fa-paint-roller",
        imagem: "images/pintura-parede.png",
        preco: 35.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 7
    },
    {
        id: 5,
        nome: "Instalação de Cortina/Persiana",
        descricao: "Instalação de cortinas, persianas e trilhos com medição e ajuste perfeito.",
        categoria: "montagem",
        icone: "fas fa-window-maximize",
        imagem: "images/instalar-cortina.png",
        preco: 75.00,
        precoOriginal: 95.00,
        promocao: true,
        popularidade: 6
    },
    {
        id: 6,
        nome: "Arrumar Máquina de Lavar",
        descricao: "Conserto e manutenção de máquinas de lavar roupas de todas as marcas.",
        categoria: "eletrica",
        icone: "fas fa-wash",
        imagem: "images/consertar-maquina.png",
        preco: 150.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 8
    },
    {
        id: 7,
        nome: "Trocar Torneira",
        descricao: "Substituição de torneiras antigas por modernas com garantia contra vazamentos.",
        categoria: "hidraulica",
        icone: "fas fa-faucet",
        imagem: "images/trocar-torneira.png",
        preco: 90.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 9
    },
    {
        id: 8,
        nome: "Consertar Descarga",
        descricao: "Reparo de descargas com troca de peças danificadas e regulagem do fluxo.",
        categoria: "hidraulica",
        icone: "fas fa-toilet",
        imagem: "images/consertar-descarga.png",
        preco: 65.00,
        precoOriginal: 80.00,
        promocao: true,
        popularidade: 7
    },
    {
        id: 9,
        nome: "Pequenos Reparos Elétricos",
        descricao: "Reparos em tomadas, interruptores, disjuntores e pequenos problemas elétricos.",
        categoria: "eletrica",
        icone: "fas fa-bolt",
        imagem: "images/reparos-eletricos.png",
        preco: 80.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 8
    },
    {
        id: 10,
        nome: "Instalar Chuveiro",
        descricao: "Instalação completa de chuveiros elétricos com conexões seguras e teste de funcionamento.",
        categoria: "hidraulica",
        icone: "fas fa-shower",
        imagem: "images/instalar-chuveiro.png",
        preco: 110.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 9
    },
    {
        id: 11,
        nome: "Colocar Quadro na Parede",
        descricao: "Fixação segura de quadros, espelhos e objetos decorativos em qualquer tipo de parede.",
        categoria: "montagem",
        icone: "fas fa-image",
        imagem: "images/colocar-quadro.png",
        preco: 40.00,
        precoOriginal: 55.00,
        promocao: true,
        popularidade: 6
    },
    {
        id: 12,
        nome: "Limpeza Pós-Obra",
        descricao: "Limpeza completa após reformas e construções, removendo entulhos e resíduos.",
        categoria: "limpeza",
        icone: "fas fa-broom",
        imagem: "images/limpeza-pos-obra.png",
        preco: 200.00,
        precoOriginal: null,
        promocao: false,
        popularidade: 5
    }
];

// Variáveis globais para controle do estado
let servicosFiltrados = [...servicos];
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
let servicoSelecionado = null;

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

// Função principal de inicialização
function inicializarApp() {
    renderizarServicos(servicos);
    configurarEventListeners();
    atualizarContadorFavoritos();
}

// Configuração de todos os event listeners
function configurarEventListeners() {
    // Filtros por categoria
    const filtros = document.querySelectorAll('.filtro-btn');
    filtros.forEach(filtro => {
        filtro.addEventListener('click', function() {
            // Remove classe 'active' de todos os filtros
            filtros.forEach(f => f.classList.remove('active'));
            // Adiciona classe 'active' ao filtro clicado
            this.classList.add('active');
            
            const categoria = this.dataset.categoria;
            filtrarPorCategoria(categoria);
        });
    });

    // Barra de busca
    const barraBusca = document.getElementById('barraBusca');
    barraBusca.addEventListener('input', function() {
        filtrarPorNome(this.value);
    });

    // Ordenação
    const selectOrdenacao = document.getElementById('ordenarPor');
    selectOrdenacao.addEventListener('change', function() {
        ordenarServicos(this.value);
    });

    // Botão de favoritos no header
    const btnFavoritos = document.getElementById('favoritosBtn');
    btnFavoritos.addEventListener('click', abrirModalFavoritos);

    // Formulário de orçamento
    const formOrcamento = document.getElementById('formOrcamento');
    formOrcamento.addEventListener('submit', enviarSolicitacaoOrcamento);

    // Fechar modal clicando fora
    const modais = document.querySelectorAll('.modal');
    modais.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });
}

// Função para renderizar os serviços na tela
function renderizarServicos(lista) {
    const container = document.getElementById('servicosContainer');
    const semResultados = document.getElementById('semResultados');
    
    if (lista.length === 0) {
        container.innerHTML = '';
        semResultados.classList.remove('hidden');
        return;
    }

    semResultados.classList.add('hidden');
    
    container.innerHTML = lista.map(servico => {
        const isFavorito = favoritos.includes(servico.id);
        const precoHtml = servico.precoOriginal ? 
            `<span class="preco-original">R$ ${servico.precoOriginal.toFixed(2)}</span>R$ ${servico.preco.toFixed(2)}` : 
            `R$ ${servico.preco.toFixed(2)}`;
        
        return `
            <div class="servico-card ${servico.promocao ? 'promocao' : ''}">
                <div class="card-image">
                    <img src="${servico.imagem}" alt="${servico.nome}" loading="lazy">
                    <button class="btn-favorito ${isFavorito ? 'ativo' : ''}" onclick="toggleFavorito(${servico.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <h3>${servico.nome}</h3>
                    <p>${servico.descricao}</p>
                    <span class="categoria-tag">${obterNomeCategoria(servico.categoria)}</span>
                </div>
                <div class="card-footer">
                    <div class="preco">
                        ${precoHtml}
                    </div>
                    <button class="btn-orcamento" onclick="abrirModalOrcamento(${servico.id})">
                        <i class="fas fa-calculator"></i>
                        Orçamento
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Adicionar animação de entrada aos cards
    const cards = container.querySelectorAll('.servico-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Função para obter nome amigável da categoria
function obterNomeCategoria(categoria) {
    const nomes = {
        'eletrica': 'Elétrica',
        'hidraulica': 'Hidráulica',
        'montagem': 'Montagem',
        'pintura': 'Pintura',
        'limpeza': 'Limpeza'
    };
    return nomes[categoria] || categoria;
}

// Filtrar serviços por categoria
function filtrarPorCategoria(categoria) {
    if (categoria === 'todos') {
        servicosFiltrados = [...servicos];
    } else {
        servicosFiltrados = servicos.filter(servico => servico.categoria === categoria);
    }
    
    // Aplicar busca por nome se houver texto na barra
    const textoBusca = document.getElementById('barraBusca').value;
    if (textoBusca.trim()) {
        filtrarPorNome(textoBusca);
    } else {
        renderizarServicos(servicosFiltrados);
    }
}

// Filtrar serviços por nome
function filtrarPorNome(texto) {
    const textoLimpo = texto.toLowerCase().trim();
    
    if (!textoLimpo) {
        renderizarServicos(servicosFiltrados);
        return;
    }
    
    const resultados = servicosFiltrados.filter(servico => 
        servico.nome.toLowerCase().includes(textoLimpo) ||
        servico.descricao.toLowerCase().includes(textoLimpo) ||
        obterNomeCategoria(servico.categoria).toLowerCase().includes(textoLimpo)
    );
    
    renderizarServicos(resultados);
}

// Ordenar serviços
function ordenarServicos(criterio) {
    let servicosOrdenados;
    
    switch (criterio) {
        case 'preco-menor':
            servicosOrdenados = [...servicosFiltrados].sort((a, b) => a.preco - b.preco);
            break;
        case 'preco-maior':
            servicosOrdenados = [...servicosFiltrados].sort((a, b) => b.preco - a.preco);
            break;
        case 'promocao':
            servicosOrdenados = [...servicosFiltrados].sort((a, b) => b.promocao - a.promocao);
            break;
        case 'popular':
        default:
            servicosOrdenados = [...servicosFiltrados].sort((a, b) => b.popularidade - a.popularidade);
            break;
    }
    
    renderizarServicos(servicosOrdenados);
}

// Toggle favorito
function toggleFavorito(servicoId) {
    const index = favoritos.indexOf(servicoId);
    
    if (index === -1) {
        // Adicionar aos favoritos
        favoritos.push(servicoId);
        mostrarNotificacao('Serviço adicionado aos favoritos!', 'success');
    } else {
        // Remover dos favoritos
        favoritos.splice(index, 1);
        mostrarNotificacao('Serviço removido dos favoritos!', 'info');
    }
    
    // Salvar no localStorage
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    
    // Atualizar contador
    atualizarContadorFavoritos();
    
    // Re-renderizar para atualizar os ícones
    const textoBusca = document.getElementById('barraBusca').value;
    if (textoBusca.trim()) {
        filtrarPorNome(textoBusca);
    } else {
        renderizarServicos(servicosFiltrados);
    }
}

// Atualizar contador de favoritos
function atualizarContadorFavoritos() {
    const contador = document.getElementById('contadorFavoritos');
    contador.textContent = favoritos.length;
}

// Abrir modal de orçamento
function abrirModalOrcamento(servicoId) {
    servicoSelecionado = servicos.find(s => s.id === servicoId);
    
    if (!servicoSelecionado) return;
    
    // Preencher informações do serviço no modal
    document.getElementById('nomeServicoModal').textContent = servicoSelecionado.nome;
    document.getElementById('descricaoServicoModal').textContent = servicoSelecionado.descricao;
    
    // Limpar formulário
    document.getElementById('formOrcamento').reset();
    
    // Mostrar modal
    document.getElementById('modalOrcamento').classList.add('show');
}

// Fechar modal de orçamento
function fecharModal() {
    document.getElementById('modalOrcamento').classList.remove('show');
    servicoSelecionado = null;
}

// Enviar solicitação de orçamento
function enviarSolicitacaoOrcamento(event) {
    event.preventDefault();
    
    // Coletar dados do formulário
    const dadosFormulario = {
        servico: servicoSelecionado.nome,
        nome: document.getElementById('nomeCliente').value,
        telefone: document.getElementById('telefoneCliente').value,
        email: document.getElementById('emailCliente').value,
        endereco: document.getElementById('enderecoCliente').value,
        detalhes: document.getElementById('detalhesServico').value,
        dataPreferencia: document.getElementById('preferenceData').value
    };
    
    // Simular envio (em uma aplicação real, enviaria para um servidor)
    console.log('Dados da solicitação:', dadosFormulario);
    
    // Mostrar mensagem de sucesso
    mostrarNotificacao('Solicitação enviada com sucesso! Entraremos em contato em breve.', 'success');
    
    // Fechar modal
    fecharModal();
}

// Abrir modal de favoritos
function abrirModalFavoritos() {
    const modal = document.getElementById('modalFavoritos');
    const listaFavoritos = document.getElementById('listaFavoritos');
    
    if (favoritos.length === 0) {
        listaFavoritos.innerHTML = `
            <div class="sem-resultados">
                <i class="fas fa-heart"></i>
                <h3>Nenhum favorito ainda</h3>
                <p>Adicione serviços aos seus favoritos para vê-los aqui.</p>
            </div>
        `;
    } else {
        const servicosFavoritos = servicos.filter(s => favoritos.includes(s.id));
        listaFavoritos.innerHTML = servicosFavoritos.map(servico => `
            <div class="servico-card" style="margin-bottom: 1rem;">
                <div class="card-image">
                    <img src="${servico.imagem}" alt="${servico.nome}" loading="lazy">
                    <button class="btn-favorito ativo" onclick="toggleFavorito(${servico.id}); abrirModalFavoritos();">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <h3>${servico.nome}</h3>
                    <p>${servico.descricao}</p>
                    <span class="categoria-tag">${obterNomeCategoria(servico.categoria)}</span>
                </div>
                <div class="card-footer">
                    <div class="preco">R$ ${servico.preco.toFixed(2)}</div>
                    <button class="btn-orcamento" onclick="fecharModalFavoritos(); abrirModalOrcamento(${servico.id});">
                        <i class="fas fa-calculator"></i>
                        Orçamento
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    modal.classList.add('show');
}

// Fechar modal de favoritos
function fecharModalFavoritos() {
    document.getElementById('modalFavoritos').classList.remove('show');
}

// Função para mostrar notificações
function mostrarNotificacao(mensagem, tipo = 'info') {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao ${tipo}`;
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'success' ? '#10b981' : tipo === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    notificacao.textContent = mensagem;
    
    // Adicionar CSS da animação se ainda não existir
    if (!document.querySelector('#notificacao-styles')) {
        const style = document.createElement('style');
        style.id = 'notificacao-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notificacao);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 300);
    }, 3000);
}

// Função para scroll suave até uma seção
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: sectionPosition,
            behavior: 'smooth'
        });
    }
}

// Função para formatar telefone while typing
document.addEventListener('DOMContentLoaded', function() {
    const telefoneInput = document.getElementById('telefoneCliente');
    
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                if (value.length <= 2) {
                    value = `(${value}`;
                } else if (value.length <= 6) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
                }
            }
            
            e.target.value = value;
        });
    }
});

// Configuração de data mínima para hoje
document.addEventListener('DOMContentLoaded', function() {
    const dataInput = document.getElementById('preferenceData');
    if (dataInput) {
        const hoje = new Date().toISOString().split('T')[0];
        dataInput.min = hoje;
    }
});

// Efeito de scroll no header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--cor-branco)';
        header.style.backdropFilter = 'none';
    }
});

// Lazy loading para melhor performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const elementos = document.querySelectorAll('.depoimento, .feature');
        elementos.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }, 500);
});
