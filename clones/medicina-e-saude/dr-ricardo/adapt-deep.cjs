const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

function replaceAll(target, replacement) {
  if (!html.includes(target)) {
    console.warn(`[WARN] Target not found: "${target.slice(0, 50)}..."`);
    return;
  }
  const count = html.split(target).length - 1;
  html = html.split(target).join(replacement);
  console.log(`✓ Replaced (${count}x): "${target.slice(0, 35)}..." -> "${replacement.slice(0, 35)}..."`);
}

// 1. Dr. Ricardo bio section (rec630435465)
replaceAll(
  'of training, experience and skill',
  'com mais de 30 anos de experiência e dedicação'
);
replaceAll(
  'with the highest level',
  'Cirurgião Plástico formado pela Unicamp'
);
replaceAll(
  'Choose a Rhinoplasty surgeon',
  'CRM-SP 66351 • RQE 14201 • Campinas-SP'
);

// 2. What We Do (rec630428990)
replaceAll(
  'Dr. Ricardo Andrade, a renowned rhinoplasty specialist in Campinas-SP with the highest level of training, experience, and skill.',
  'Dr. Ricardo Andrade — Cirurgião Plástico formado pela Unicamp, com mais de três décadas de dedicação cirúrgica, rigor ético e atendimento humanizado.'
);
replaceAll(
  '>Specialty<',
  '>Cirurgia<'
);

// 3. Cuidados Além da Beleza / Filosofia (rec630503658)
replaceAll(
  "beautiful noses are achieved through a thoughtful combination of Art and Science. This philosophy is crucial, especially in rhinoplasty surgery, where the ability to sculpt aesthetically pleasing noses is achieved through dedicated learning and extensive rhinoplasty nose surgery training. Dr. Ricardo believes that plastic surgery rhinoplasty and plastic surgery nose reconstruction are not just medical procedures but an art that requires passion and precision.",
  "A cirurgia plástica contemporânea exige sensibilidade artística, respeito à anatomia individual e rigor técnico inegociável. O Dr. Ricardo Andrade alia mais de três décadas de aprimoramento na Unicamp e centros internacionais para entregar resultados harmônicos, elegantes e naturais. Cada plano operatório é desenhado sob medida para valorizar a individualidade e a autoestima de quem nos confia sua transformação."
);

// 4. Seção Art & Wonder (rec630579574)
replaceAll(
  '>As great work is often<',
  '>A verdadeira excelência cirúrgica<'
);
replaceAll(
  '>the culmination<',
  '>nasce da união entre<'
);
replaceAll(
  '>both<',
  '>a ciência<'
);
replaceAll(
  '>so is<',
  '>e a arte de<'
);
replaceAll(
  '>applied skill and wonder,<',
  '>cuidar da sua autoestima com rigor,<'
);
replaceAll(
  '>of<',
  '>ética e<'
);
replaceAll(
  '>The Art<',
  '>Dedicação<'
);
replaceAll(
  '>of Beleza<',
  '>Exemplar<'
);
replaceAll(
  '>often<',
  '>sempre<'
);
replaceAll(
  '>and wonder,<',
  '>e precisão,<'
);
replaceAll(
  '>applied skill<',
  '>técnica cirúrgica<'
);

// 5. 7 Steps Timeline (rec630580488)
replaceAll(
  'One-on-one Consultation with Dr. Ricardo',
  '1. Avaliação Detalhada e Humanizada'
);
replaceAll(
  'Our Consultation Process is unhurried, private, and thorough.',
  'Consulta médica atenciosa e privativa para compreender suas metas e planejar sua cirurgia.'
);
replaceAll(
  '>Preview results<',
  '>2. Planejamento Sob Medida<'
);
replaceAll(
  'We use computer imaging and Morphing Technology to help you visualize your possible outcomes.',
  'Definição precisa da técnica mais indicada para o seu biotipo, com total alinhamento de expectativas.'
);
replaceAll(
  '>Surgical plan<',
  '>3. Exames & Segurança Rigorosa<'
);
replaceAll(
  'We believe that informed patients are empowered patients.',
  'Bateria completa de exames pré-operatórios e risco cirúrgico para sua máxima tranquilidade.'
);
replaceAll(
  'We will guide you through the process and answer questions.',
  'Procedimento em hospital estruturado de ponta em Campinas com anestesiologia dedicada.'
);
replaceAll(
  '>TAILORED RESULTS<',
  '>CIRURGIA PERSONALIZADA<'
);
replaceAll(
  '>glance<',
  '>COMPLETA<'
);
replaceAll(
  '>at-a-<',
  '>JORNADA<'
);

// 6. Detailed Services (rec630547094 & rec658898876)
replaceAll(
  'Changes the shape of the nose to achieve more balance',
  'Mastopexia, mamoplastia e contorno mamário com prótese de recuperação rápida R24R'
);
replaceAll(
  'Catering to a wide range of ethnicities from Asian to Middle Eastern, to African and Afro-American and Hispanic',
  'Atendimento personalizado respeitando a diversidade anatômica e os objetivos de cada paciente'
);
replaceAll(
  'Catering to a wide range of ethnicities from Asian',
  'Tecnologias cirúrgicas modernas para contorno corporal, Mini Lipo a Laser e Abdominoplastia'
);
replaceAll(
  'Requires operating on a nose that',
  'Cirurgias faciais de rejuvenescimento: Frontoplastia, Lifting Facial e Otoplastia'
);
replaceAll(
  'Non-surgical. Designed to sculpt a more aesthetic',
  'Procedimentos dermatológicos avançados: Toxina Botulínica, Preenchimentos e Laser'
);
replaceAll(
  '>Adjunct Procedures<',
  '>Cirurgias Associadas<'
);
replaceAll(
  'Offered in conjunction with',
  'Protocolos integrados para valorizar'
);
replaceAll(
  'nose that perfectly suits the face',
  'sua harmonia com naturalidade'
);
replaceAll(
  'Rhinoplasty to further define the face',
  'seu bem-estar com segurança'
);
replaceAll(
  '>Made-to-measure results<',
  '>Resultados Sob Medida<'
);
replaceAll(
  '>Made-to-measure<',
  '>Sob Medida<'
);
replaceAll(
  '>results<',
  '>Resultados<'
);

// 7. Dr. Ricardo's bio block in approach section (rec630576135)
replaceAll(
  "Dr. Ricardo Andrade's over a decade of dedicated experience and skill in both aesthetic and functional rhinoplasty has made him a leading figure in Campinas-SP rhinoplasty services. Through a highly personalized experience, he helps patients attain their ideal natural beauty with exemplary surgical results, ensuring that anyone looking for the best rhinoplasty Campinas-SP can offer is in capable hands. For those considering making changes to the appearance of their nose, whether through rhinoplasty surgery, rhinoplasty operation, or seeking a rhinoplasty consultation in Campinas-SP, Dr. Ricardo and our team are dedicated to supporting you in loving your face even more. Contact us to book a consultation and start your journey towards achieving your ideal nose with the best plastic surgery rhinoplasty in Campinas-SP.",
  "Com formação acadêmica e residência médica no prestigiado Hospital de Clínicas da Unicamp, o Dr. Ricardo Andrade construiu uma sólida carreira pautada na ética, atualização constante e excelência cirúrgica. Autor de mais de 70 artigos científicos e participante de mais de 200 cursos no Brasil e no exterior, é referência em Campinas-SP em cirurgias de recuperação rápida R24R, mamas, rinoplastia, blefaroplastia e contorno corporal. Em sua clínica no Jardim Chapadão, cada paciente é acolhido com atenção individualizada e discrição absoluta."
);

// 8. Address in rec638094575 (footer and contact)
replaceAll(
  '1310 Ave. Thérèse-Lavoie-Roux<br>Campinas-SP, QC.<br>H2V 0B2',
  'Rua Dr. Barbosa de Andrade, 485<br>Jardim Chapadão – Campinas/SP<br>CEP 13070-158'
);
replaceAll(
  '1310 Ave. Thérèse-Lavoie-Roux',
  'Rua Dr. Barbosa de Andrade, 485'
);

// 9. Photos in the showcase / Before & After cards
// Let's replace some images with Dr. Ricardo's real clinic & procedure photos
replaceAll(
  'assets/Untitled_2.jpg',
  'assets/clinica-foto-01.jpg'
);
replaceAll(
  'assets/1_JB_Before_Front_Vi.jpg',
  'assets/procedimento-mamas.jpg'
);
replaceAll(
  'assets/1_JB_After_Front_Vie.jpg',
  'assets/procedimento-mamas.jpg'
);
replaceAll(
  'assets/3_EK_Side_Profile_Be.jpg',
  'assets/procedimento-corporais.jpg'
);
replaceAll(
  'assets/3_EK_Side_Profile_Af.jpg',
  'assets/procedimento-corporais.jpg'
);
replaceAll(
  'assets/5_DS_Front_View_Befo.jpg',
  'assets/procedimento-faciais.jpg'
);
replaceAll(
  'assets/5_DS_Front_View_Afte.png',
  'assets/procedimento-faciais.jpg'
);
replaceAll(
  'assets/tild6562-6536-4731-a561-313038616338_3.jpg',
  'assets/clinica-foto-02.jpg'
);
replaceAll(
  'assets/tild6465-3039-4736-b030-326238346239_4.jpg',
  'assets/clinica-foto-03.jpg'
);

// Save updated html
fs.writeFileSync(filePath, html, 'utf8');
console.log('Second pass finished successfully! File length:', html.length);
