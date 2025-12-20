// Adicione estas funções ao arquivo main.js existente

// Função para o sistema de tabs
function initTabs() {
    const tabs = document.querySelectorAll('.ifshop-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remover classe active de todas as tabs
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Adicionar classe active na tab clicada
                this.classList.add('active');
                
                // Mostrar o conteúdo correspondente
                const targetTab = document.getElementById(`tab-${tabId}`);
                if (targetTab) {
                    targetTab.classList.add('active');
                    
                    // Scroll suave para a tab
                    targetTab.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Função para filtros de funcionalidades
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Atualizar botão ativo
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrar conteúdo (implementação básica)
                console.log(`Filtrar por: ${filter}`);
                // Implementar lógica de filtro real aqui
            });
        });
    }
}

// Atualize a função principal para incluir as novas inicializações
document.addEventListener('DOMContentLoaded', function() {
    // ... código existente ...
    
    // Inicializar novas funcionalidades
    initTabs();
    initFilters();
    
    // ... resto do código existente ...
});






// Função para destacar o link ativo no menu
document.addEventListener('DOMContentLoaded', function() {
    // Obter o nome do arquivo atual
    const currentPage = window.location.pathname.split('/').pop();
    
    // Remover classe active de todos os links
    const navLinks = document.querySelectorAll('.ifshop-nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Verificar qual link corresponde à página atual
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Fechar menu mobile ao clicar em um link
    const mobileLinks = document.querySelectorAll('#mobileMenu .ifshop-nav-link');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            const bsCollapse = new bootstrap.Collapse(mobileMenu);
            bsCollapse.hide();
        });
    });
    
    // Sistema de tabs nas funcionalidades
    const tabs = document.querySelectorAll('.ifshop-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover classe active de todas as tabs
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Adicionar classe active na tab clicada
            this.classList.add('active');
            
            // Mostrar o conteúdo correspondente
            document.getElementById(`tab-${tabId}`).classList.add('active');
        });
    });
    
    // Sistema de modal para screenshots (se existir)
    const screenshotModal = document.getElementById('screenshotModal');
    if (screenshotModal) {
        const modalClose = document.querySelector('.screenshot-modal-close');
        const modalImg = document.querySelector('.screenshot-modal-img');
        const modalCaption = document.querySelector('.screenshot-modal-caption');
        
        // Fechar modal com ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && screenshotModal.style.display === 'flex') {
                closeModal();
            }
        });
        
        // Fechar modal clicando fora da imagem
        screenshotModal.addEventListener('click', function(e) {
            if (e.target === screenshotModal) {
                closeModal();
            }
        });
        
        // Função para abrir modal
        window.openModal = function(modalId) {
            // Em uma implementação real, aqui carregaríamos a imagem correspondente
            screenshotModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        };
        
        // Função para fechar modal
        function closeModal() {
            screenshotModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }
    }
});