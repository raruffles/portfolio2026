document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '5519988421552';

    // 1. Menu mobile acessível
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    const closeMenu = () => {
        if (!menuToggle || !navMenu) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
    };

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            navMenu.classList.toggle('is-open', !isOpen);
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
    }

    // 2. Pré-selecionar pacote ao clicar nos CTAs dos 3 pacotes
    const packageSelect = document.getElementById('campo-pacote');
    document.querySelectorAll('[data-select-package]').forEach((button) => {
        button.addEventListener('click', () => {
            const selectedValue = button.getAttribute('data-select-package');
            if (packageSelect && selectedValue) {
                packageSelect.value = selectedValue;
            }
        });
    });

    // 3. Formulário de briefing (6 campos)
    const form = document.getElementById('briefing-form');
    const formError = document.getElementById('form-error');
    const successBox = document.getElementById('briefing-success');
    const whatsappBriefingLink = document.getElementById('whatsapp-briefing-link');

    if (form && formError && successBox) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const nomeWhatsapp = form.nome_whatsapp.value.trim();
            const empresaSegmento = form.empresa_segmento.value.trim();
            const temSite = form.tem_site.value;
            const tipoSite = form.tipo_site.value;
            const objetivo = form.objetivo.value;
            const sobreNegocio = form.sobre_negocio.value.trim();

            if (!nomeWhatsapp || !empresaSegmento || !temSite || !tipoSite || !objetivo || !sobreNegocio) {
                formError.textContent = 'Preencha todos os 6 campos para enviar o briefing.';
                formError.hidden = false;
                return;
            }

            formError.hidden = true;

            const messageLines = [
                'Olá, vim pelo site da Yatagarasu e enviei meu briefing:',
                `• Nome / WhatsApp: ${nomeWhatsapp}`,
                `• Empresa / Segmento: ${empresaSegmento}`,
                `• Já tem site: ${temSite}`,
                `• Pacote de interesse: ${tipoSite}`,
                `• Objetivo principal: ${objetivo}`,
                `• Sobre o negócio: ${sobreNegocio}`
            ];

            if (whatsappBriefingLink) {
                const encoded = encodeURIComponent(messageLines.join('\n'));
                whatsappBriefingLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
            }

            form.hidden = true;
            successBox.hidden = false;
            successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
});
