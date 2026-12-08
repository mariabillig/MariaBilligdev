document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualiza o ano automaticamente no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 3. Alternador Interativo no Hero (<Código /> vs Preview UI)
  const modeButtons = document.querySelectorAll('.mode-btn');
  const codeView = document.getElementById('codeView');
  const previewView = document.getElementById('previewView');

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modeButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const selectedMode = btn.dataset.mode;
      if (selectedMode === 'code') {
        codeView.classList.remove('hidden');
        previewView.classList.add('hidden');
      } else {
        codeView.classList.add('hidden');
        previewView.classList.remove('hidden');
      }
    });
  });

  // 4. Pré-seleção de Serviço ao clicar nos Cards
  const serviceButtons = document.querySelectorAll('.select-service');
  const serviceSelect = document.getElementById('service');
  const contactSection = document.getElementById('contato');

  serviceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const chosenService = btn.dataset.service;
      if (serviceSelect) {
        serviceSelect.value = chosenService;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 5. Modal de Projetos Conceituais
  const projectsData = [
    {
      category: '// PROJETO CONCEITUAL 01 — PERSONALIZADOS',
      title: 'Symons Artes — Vitrine de Personalizados',
      description: 'Projeto autoral desenvolvido para explorar a apresentação de itens personalizados na web. Estruturado para valorizar detalhes visuais, facilitar a leitura das opções e conduzir o visitante ao contato com clareza.',
      specs: ['Projeto Conceitual', 'HTML5 Semântico', 'CSS Grid & Flexbox', 'Design Responsivo']
    },
    {
      category: '// PROJETO CONCEITUAL 02 — CLÍNICA DE ESTÉTICA',
      title: 'MB Estética Avançada — Experiência Digital',
      description: 'Projeto autoral criado para exercitar a construção de uma interface elegante e acolhedora voltada à área de estética avançada, com organização objetiva de informações, boa legibilidade e chamada para atendimento.',
      specs: ['Projeto Conceitual', 'UI & Hierarquia Visual', 'JavaScript Interativo', 'Responsividade Mobile']
    }
  ];

  const modal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalCta = document.getElementById('modalCta');
  const openModalButtons = document.querySelectorAll('.open-modal');

  openModalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.project);
      const data = projectsData[index];
      if (!data || !modal) return;

      document.getElementById('modalCategory').textContent = data.category;
      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalDescription').textContent = data.description;

      const specsContainer = document.getElementById('modalSpecs');
      specsContainer.innerHTML = data.specs.map(spec => `<span>${spec}</span>`).join('');

      modal.classList.remove('hidden');
    });
  });

  const closeProjectModal = () => {
    if (modal) modal.classList.add('hidden');
  };

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
  if (modalCta) modalCta.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  // 6. Copiar E-mail com Feedback Visual
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');

  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        copyEmailBtn.textContent = 'Copiado!';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copiar';
        }, 2200);
      } catch {
        copyEmailBtn.textContent = 'Erro ao copiar';
      }
    });
  }

  // 7. Validação e Envio Simulado do Formulário
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = '// Por favor, preencha todos os campos obrigatórios.';
        return;
      }

      formFeedback.textContent = `// Obrigada, ${name}! Sua mensagem foi preparada com sucesso.`;
      contactForm.reset();
    });
  }
});