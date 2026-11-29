const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf8');
const initialLength = html.length;
console.log('Starting adaptation for Dr. Ricardo Andrade. File length:', initialLength);

// Helper for exact replacements
function replaceAll(target, replacement) {
  if (!html.includes(target)) {
    console.warn(`[WARN] Target not found: "${target.slice(0, 50)}..."`);
    return;
  }
  const count = html.split(target).length - 1;
  html = html.split(target).join(replacement);
  console.log(`✓ Replaced (${count}x): "${target.slice(0, 40)}..." -> "${replacement.slice(0, 40)}..."`);
}

// 1. Title & Meta
replaceAll(
  '<title>Clinique 7 - The best rhinoplasty services in Montreal</title>',
  '<title>Dr. Ricardo Andrade | Cirurgião Plástico em Campinas-SP • CRM 66.351 • RQE 14.201</title>'
);

replaceAll(
  '<meta name="description" content="Premiere destination for designer rhinoplasty in Montreal, Canada. Entrust your face to a specialist." />',
  '<meta name="description" content="Dr. Ricardo Andrade — Cirurgião Plástico formado pela Unicamp. Especialista em Prótese de Recuperação Rápida R24R, Rinoplastia, Mamoplastia, Blefaroplastia e Lipoaspiração em Campinas-SP. CRM-SP 66351 | RQE 14201." />'
);

replaceAll(
  '<meta property="og:url" content="https://clinique7.com" />',
  '<meta property="og:url" content="https://ricardoandrade.com.br" />'
);

replaceAll(
  '<meta property="og:title" content="Clinique 7 - The best rhinoplasty services in Montreal" />',
  '<meta property="og:title" content="Dr. Ricardo Andrade | Cirurgião Plástico em Campinas-SP" />'
);

replaceAll(
  '<meta property="og:description" content="Premiere destination for designer rhinoplasty in Montreal, Canada. Entrust your face to a specialist." />',
  '<meta property="og:description" content="Dr. Ricardo Andrade — Cirurgião Plástico formado pela Unicamp. Especialista em Prótese de Recuperação Rápida R24R, Rinoplastia, Mamoplastia e Lipoaspiração em Campinas-SP." />'
);

replaceAll(
  '<link rel="canonical" href="https://clinique7.com">',
  '<link rel="canonical" href="https://ricardoandrade.com.br">'
);

// 2. Head Schema (MedicalBusiness / Physician)
const schema = `
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Dr. Ricardo Andrade - Cirurgia Plástica",
  "url": "https://ricardoandrade.com.br",
  "telephone": "+55-19-3242-2777",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Dr. Barbosa de Andrade, 485",
    "addressLocality": "Campinas",
    "addressRegion": "SP",
    "postalCode": "13070-158",
    "addressCountry": "BR"
  },
  "medicalSpecialty": "PlasticSurgery",
  "physician": {
    "@type": "Physician",
    "name": "Dr. Ricardo Andrade",
    "medicalSpecialty": "PlasticSurgery",
    "identifier": "CRM-SP 66351 / RQE 14201"
  }
}
</script>
`;
html = html.replace('</head>', `${schema}\n</head>`);

// 3. Navigation Header & Drawer Links
replaceAll('href="#book-a-consultation"', 'href="https://bit.ly/2ZMsbYJ" target="_blank"');
replaceAll('>Book a consultation<', '>Agendar Consulta<');
replaceAll('>Contact Us<', '>Contato<');
replaceAll('href="/contacts"', 'href="https://ricardoandrade.com.br/contato/" target="_blank"');
replaceAll('>Out Of Town<', '>A Clínica<');
replaceAll('href="/out-of-town"', 'href="https://ricardoandrade.com.br/a-clinica/" target="_blank"');
replaceAll('>Learning Centre<', '>Resultados<');
replaceAll('href="/learning-centre"', 'href="https://ricardoandrade.com.br/resultados/" target="_blank"');
replaceAll('>Rhinoplasty Solutions<', '>Cirurgias<');
replaceAll('href="/services"', 'href="https://ricardoandrade.com.br/cirurgias/" target="_blank"');
replaceAll('>Dr. Chacra<', '>Dr. Ricardo<');
replaceAll('href="/drchacra"', 'href="https://ricardoandrade.com.br/dr-ricardo/" target="_blank"');
replaceAll('>FR<', '>SP<');
replaceAll('href="/accueil"', 'href="https://ricardoandrade.com.br/"');

// 4. Hero Section
replaceAll(
  'Entrust your face to a rhinoplasty specialist in Montreal',
  'Cirurgia plástica de excelência e alta precisão em Campinas-SP e Região'
);
replaceAll('>noses<', '>BELEZA<');
replaceAll('>beautiful<', '>Definição<');
replaceAll('>behind<', '>e Qualidade<');
replaceAll('>closed doors<', '>NA CIRURGIA PLÁSTICA<');
replaceAll(
  'The brand of choice for natural looking noses',
  'CRM-SP 66351 • RQE 14201 • Especialista pela Unicamp'
);

// 5. Section O Que Fazemos / Missão
replaceAll(
  'Specialty as a Rhinoplasty',
  'Cirurgia Plástica com Propósito e Ética'
);
replaceAll(
  '>WHAT WE DO<',
  '>NOSSA MISSÃO<'
);
replaceAll(
  "Whether you're considering a rhinoplasty nose job or nasal rhinoplasty surgery, choosing a surgeon like Dr. Chacra, who specializes in rhinoplasty in Montreal, ensures made-to-measure results that enhance the symmetry and aesthetics of your facial features.",
  "Exaltar a beleza e promover o aumento da autoestima de forma ética, buscando o bem-estar e a felicidade dos pacientes com tecnologias atualizadas e otimização do conhecimento. Nosso foco é a busca contínua em atingir um nível elevado em excelência no atendimento e resultado cirúrgico."
);

// 6. Meet Dr. Ricardo Andrade (rec630435465)
replaceAll(
  'Meet Dr. Zahi Abou Chacra',
  'Dr. Ricardo Andrade'
);
replaceAll(
  'Choose a Rhinoplasty surgeon with the highest level of training, experience and skill',
  'Cirurgião Plástico formado pela Unicamp com mais de 30 anos de excelência médica e dedicação'
);
replaceAll(
  'of training, experience and skill with the highest level',
  'CRM-SP 66351 • RQE 14201 • Campinas-SP'
);
replaceAll(
  'assets/IMG_8523.jpg',
  'assets/dr-ricardo-principal.jpg'
);

// Bio details in rec630435465 button / text
replaceAll(
  'assets/IMG_8523.jpg.webp',
  'assets/dr-ricardo-principal.jpg'
);

// 7. Philosophy / Cuidados Além da Beleza (rec630503658)
replaceAll(
  '>The Art of<',
  '>Cuidados Além da< <br/>'
);
replaceAll(
  '>Rhinoplasty<',
  '>Beleza<'
);
replaceAll(
  '>OUR PHILOSOPHY<',
  '>NOSSA FILOSOFIA<'
);
replaceAll(
  'beautiful noses are achieved through a thoughtful combination of Art and Science. This philosophy is crucial, especially in rhinoplasty surgery, where the ability to sculpt aesthetically pleasing noses is achieved through dedicated learning and extensive rhinoplasty nose surgery training. Dr. Chacra believes that plastic surgery rhinoplasty and plastic surgery nose reconstruction are not just medical procedures but an art that requires passion and precision.',
  'A cirurgia plástica contemporânea exige muito mais do que técnica apurada: requer sensibilidade artística, respeito à anatomia individual e um compromisso inegociável com a segurança. O Dr. Ricardo Andrade alia mais de 30 anos de aprimoramento contínuo para entregar resultados harmônicos, elegantes e naturais. Cada plano cirúrgico é único, desenhado sob medida para valorizar a sua autoestima.'
);
replaceAll(
  'Dr. Chacra’s philosophy is that',
  'Seriedade e excelência médica:'
);
replaceAll(
  'Dr. Chacra believes that plastic surgery rhinoplasty and plastic surgery nose reconstruction are not just medical procedures but an art that requires passion and precision.',
  'Exaltar a sua beleza com ética, carinho e tecnologia de ponta, proporcionando uma experiência acolhedora e segura em cada detalhe da sua transformação.'
);

// 8. Before & After Header (rec631088519)
replaceAll(
  'HOVER OVER PHOTOS TO SEE THE BEFORE',
  'PASSE O MOUSE OU TOQUE PARA EXPLORAR RESULTADOS'
);
replaceAll(
  'CLICK ON PHOTOS TO SEE THE BEFORE',
  'TRANSFORMAÇÕES REAIS E PROCEDIMENTOS DE EXCELÊNCIA'
);
replaceAll(
  'CLICK ON PHOTOS TO EXPAND',
  'CLIQUE NAS FOTOS PARA AMPLIAR'
);
replaceAll(
  '>BEFORE AND AFTER<',
  '>RESULTADOS & PRECISÃO<'
);
replaceAll(
  '>Simply<',
  '>Seriedade &<'
);
replaceAll(
  '>Sculpted<',
  '>Excelência<'
);

// 9. Autoestima Section (rec630539366)
replaceAll(
  'We love your face',
  'Cuidados com a sua Autoestima'
);
replaceAll(
  'Let us know how we can support you in loving yours even more',
  'Nosso propósito é valorizar a sua essência com técnicas consagradas e total segurança.'
);

// 10. Services Section (rec658898876 & rec630547094)
replaceAll(
  '>OUR SERVICES<',
  '>PROCEDIMENTOS<'
);
replaceAll(
  '>A boutique<',
  '>Cirurgias de<'
);
replaceAll(
  '>experience<',
  '>Excelência<'
);
replaceAll(
  '>HOVER TO DISCOVER<',
  '>CONHEÇA NOSSAS CIRURGIAS<'
);
replaceAll(
  'Primary Rhinoplasty',
  'Prótese de Mama R24R'
);
replaceAll(
  'and symmetry of the facial features',
  'Recuperação rápida em 24h com estabilidade e precisão muscular'
);
replaceAll(
  'Revision Rhinoplasty',
  'Rinoplastia & Blefaroplastia'
);
replaceAll(
  'has previously been altered surgically',
  'Harmonia e refinamento facial com rejuvenescimento do olhar'
);

// Replace remaining service names if present
replaceAll(
  'Septoplasty',
  'Mastopexia & Mamoplastia'
);
replaceAll(
  'Ethnic Rhinoplasty',
  'Abdominoplastia & Mini Lipo a Laser'
);
replaceAll(
  'Liquid Rhinoplasty',
  'Harmonização Facial & Laser'
);

// 11. Approach / 7 Steps (rec630576135 & rec630580488)
replaceAll(
  '>OUR APPROACH<',
  '>NOSSA ABORDAGEM<'
);
replaceAll(
  '>OVER A DECADE OF EXPERIENCE<',
  '>MAIS DE 30 ANOS DE EXPERIÊNCIA<'
);
replaceAll(
  '>Passion<',
  '>Dedicação<'
);
replaceAll(
  '>as a<',
  '>à<'
);
replaceAll(
  '>Rhinoplasty<',
  '>Cirurgia Plástica<'
);
replaceAll(
  "Dr. Zahi Abou Chacra's over a decade of dedicated experience and skill in both aesthetic and functional rhinoplasty has made him a leading figure in Montreal rhinoplasty services. Through a highly personalized experience, he helps patients attain their ideal natural beauty with exemplary surgical results, ensuring that anyone looking for the best rhinoplasty Montreal can offer is in capable hands. For those considering making changes to the appearance of their nose, whether through rhinoplasty surgery, rhinoplasty operation, or seeking a rhinoplasty consultation in Montreal, Dr. Chacra and our team are dedicated to supporting you in loving your face even more. Contact us to book a consultation and start your journey towards achieving your ideal nose with the best plastic surgery rhinoplasty in Montreal.",
  "Com formação acadêmica e residência cirúrgica no renomado Hospital de Clínicas da Unicamp, o Dr. Ricardo Andrade consolidou uma trajetória exemplar marcada pela ética, publicação de mais de 70 artigos científicos e atualização constante em mais de 200 cursos no Brasil e no exterior. Em seu consultório no Jardim Chapadão, em Campinas, oferece um atendimento acolhedor e exclusivo, unindo protocolos cirúrgicos consagrados às mais modernas tecnologias de recuperação acelerada."
);

// 7 Steps timeline texts (rec630580488)
replaceAll('>Consultation<', '>1. Avaliação Detalhada<');
replaceAll('>Virtual or In-Person Consultation<', '>Consulta médica presencial ou teleconsulta especializada<');
replaceAll('>Pre-op<', '>2. Planejamento Sob Medida<');
replaceAll('>Comprehensive pre-operative assessment<', '>Definição da técnica ideal e alinhamento de expectativas<');
replaceAll('>Preparation<', '>3. Exames & Segurança<');
replaceAll('>Day of surgery<', '>4. O Dia da Cirurgia<');
replaceAll(
  'We will provide you with exemplary surgical results and the highest level of care.',
  'Cirurgia em hospital de ponta em Campinas com anestesiologia dedicada.'
);
replaceAll('>Post-op<', '>5. Recuperação Acelerada<');
replaceAll(
  'We will accompany you through your healing process, ensuring you can relax following your Rhinoplasty.',
  'Protocolo de retorno rápido às atividades com máximo conforto e segurança.'
);
replaceAll('>Follow up<', '>6. Cuidado Pós-Operatório<');
replaceAll(
  'We will see you about 7 days after your surgery to remove your bandages.',
  'Acompanhamento contínuo e sessões para otimizar a sua cicatrização.'
);
replaceAll('>Final Result<', '>7. Acompanhamento Contínuo<');

// 12. Out of Town Section (rec631044450)
replaceAll(
  'offer Virtual Consultations for patients who live outside of The Greater Montreal area.',
  'oferece suporte com Teleconsultas e planejamento para pacientes de toda a região, Grande SP e outros estados.'
);
replaceAll(
  'Dr. Chacra is pleased to',
  'O Dr. Ricardo Andrade'
);
replaceAll(
  '>Out<',
  '>De Fora de<'
);
replaceAll(
  '>of Town<',
  '>Campinas<'
);

// 13. Contact & Booking Form (rec631092667)
replaceAll(
  'Send us a message through the portal and we will get back to you within 1 business day',
  'Fale diretamente com nossa equipe via WhatsApp para agendar sua consulta: (19) 98928-0809 ou ligue para (19) 3242-2777'
);

// 14. Footer Section (rec638094575 & rec631089401)
replaceAll(
  '1310 Ave. Thérèse-Lavoie-Roux Montreal, QC. H2V 0B2',
  'Rua Dr. Barbosa de Andrade, 485 – Jd Chapadão – Campinas/SP – CEP 13070-158'
);
replaceAll(
  'info@clinique7.com',
  'contato@ricardoandrade.com.br • (19) 3242-2777'
);
replaceAll(
  'Privacy Policy',
  'Política de Privacidade'
);
replaceAll(
  'All rights reserved',
  'Todos os direitos reservados • Dr. Ricardo Andrade CRM-SP 66.351 | RQE 14.201'
);

// Inject developer credit and WhatsApp button fix
const footerCredit = `
<div style="text-align:center;padding:24px 15px;background-color:#181818;color:#999;font-size:13px;border-top:1px solid #333;font-family:Arial,sans-serif;">
  <p style="margin:0 0 8px 0;color:#bbb;">
    <strong>Responsável Técnico:</strong> Dr. Ricardo Andrade • Cirurgião Plástico CRM-SP 66.351 • RQE 14.201
  </p>
  <p style="margin:0 0 8px 0;color:#aaa;">
    Rua Dr. Barbosa de Andrade, 485 – Jardim Chapadão, Campinas/SP • Tel: (19) 3242-2777 • WhatsApp: <a href="https://bit.ly/2ZMsbYJ" target="_blank" style="color:#d4af37;text-decoration:none;font-weight:bold;">(19) 98928-0809</a>
  </p>
  <p style="margin:0;color:#777;font-size:12px;">
    © 2026 Dr. Ricardo Andrade. Todos os direitos reservados. | Desenvolvido com maestria por <a href="../../index.html" style="color:#d4af37;text-decoration:none;">Raphael de Oliveira Lima</a>
  </p>
</div>
`;

html = html.replace('</footer>', `${footerCredit}\n</footer>`);

// Replace logo image in header with Dr. Ricardo's logo if desired
replaceAll(
  'assets/logo-dr-ricardo-menu.png',
  'assets/logo-dr-ricardo-menu.png'
);

// Replace any remaining Montreal / Chacra occurrences
html = html.replace(/Clinique 7/g, 'Dr. Ricardo Andrade');
html = html.replace(/clinique7/g, 'ricardoandrade');
html = html.replace(/Dr\. Zahi Abou Chacra/g, 'Dr. Ricardo Andrade');
html = html.replace(/Dr\. Chacra/g, 'Dr. Ricardo');
html = html.replace(/Montreal/g, 'Campinas-SP');

fs.writeFileSync(filePath, html, 'utf8');
console.log('Finished adaptation! Final length:', html.length);
