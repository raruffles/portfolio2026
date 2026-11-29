const fs = require('fs');

let html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');

// 1. Fix all Débora in wa.me links
html = html.replace(/wa\.me\/5512974127318\?text=Ol%C3%A1%2C\+D%C3%A9bora%21/g, 'wa.me/5512974127318?text=Ol%C3%A1%2C+Sellu+Marcenaria%21');

// 2. Fix English text in footer button
html = html.replace(
  '<div sym-bind="{"children":{"type":"Select","val":{"from":{"type":"Variable","val":"data"},"prop":"38383ae9-1aad-cbc6-b76a-f68b8fc59bbf"}}}" class="button-text">Enquire about your project here</div>',
  '<div class="button-text">Consultar Marcenaria via WhatsApp</div>'
);
html = html.replace('Enquire about your project here', 'Consultar Marcenaria via WhatsApp');

// 3. Arrow sizing safeguard - prevent any arrow from ever ballooning to huge dimensions
const arrowSafetyCSS = `
/* ==========================================================================
   PERMANENT ARROW CONTAINER & SVG SIZING (STRICT 17x11 CONSTRAINT)
   ========================================================================== */
.arrow-container {
  width: 17px !important;
  height: 11px !important;
  min-width: 17px !important;
  max-width: 17px !important;
  min-height: 11px !important;
  max-height: 11px !important;
  position: relative !important;
  overflow: hidden !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex-shrink: 0 !important;
}

.arrow,
.arrow.y-100 {
  width: 17px !important;
  height: 11px !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  display: block !important;
}

.arrow svg,
.arrow.y-100 svg,
.arrow-container svg {
  width: 17px !important;
  height: 11px !important;
  max-width: 17px !important;
  max-height: 11px !important;
  display: block !important;
}
`;

// 4. Testimonials (Words) Responsive Architecture
const testimonialsCSS = `
/* ==========================================================================
   TESTIMONIALS (WORDS) ARCHITECTURAL REDESIGN (MOBILE, TABLET & DESKTOP)
   ========================================================================== */
.section_words {
  background-color: #ede8e3 !important;
  padding: 4rem 0 !important;
  position: relative !important;
  width: 100% !important;
}

.words-wrapper {
  width: 100% !important;
}

.words-container {
  width: 100% !important;
  position: relative !important;
}

.words-list-wrapper,
.words-list {
  width: 100% !important;
  position: relative !important;
}

/* Navigation Controls (Pill Buttons) */
.testimonial-nav-arrows {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 1rem !important;
  margin-top: 2rem !important;
  position: relative !important;
  z-index: 20 !important;
}

.btn-testimonial-arrow {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.5rem !important;
  padding: 0.65rem 1.4rem !important;
  min-height: 44px !important;
  border-radius: 999px !important;
  background: #ffffff !important;
  border: 1px solid rgba(85, 72, 63, 0.25) !important;
  color: #1f1a17 !important;
  font-family: inherit !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
  -webkit-tap-highlight-color: transparent !important;
  touch-action: manipulation !important;
}

.btn-testimonial-arrow:hover,
.btn-testimonial-arrow:focus-visible {
  background: #1f1a17 !important;
  color: #ffffff !important;
  border-color: #1f1a17 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 4px 14px rgba(31, 26, 23, 0.2) !important;
}

.btn-testimonial-arrow:active {
  transform: translateY(0) scale(0.98) !important;
}

/* Mobile & Tablet Specific (< 992px) */
@media screen and (max-width: 991px) {
  .section_words {
    padding: 3rem 0 3.5rem !important;
  }

  .words-items {
    position: relative !important;
    width: 100% !important;
    height: auto !important;
  }

  .words-items .site-grid.is-flex-mob {
    display: flex !important;
    flex-direction: column !important;
    width: 100% !important;
    max-width: 100% !important;
    gap: 1.5rem !important;
  }

  .words-project {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    aspect-ratio: 16/10 !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 8px 24px rgba(0,0,0,0.06) !important;
  }

  .words-thumbnail {
    width: 100% !important;
    height: 100% !important;
  }

  .words-thumbnail img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    border-radius: 14px !important;
  }

  .words-testi-block {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 1rem !important;
  }

  .words-testi-block h2 {
    font-size: clamp(20px, 4.5vw, 24px) !important;
    line-height: 1.3 !important;
    color: #1f1a17 !important;
    margin-bottom: 0.5rem !important;
  }

  .words-testi-content .w-richtext p {
    font-size: 15.5px !important;
    line-height: 1.7 !important;
    color: #443b35 !important;
  }

  .words-source {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.25rem !important;
    margin-top: 1rem !important;
    padding-top: 0.85rem !important;
    border-top: 1px solid rgba(85, 72, 63, 0.15) !important;
  }

  .words-source p {
    font-size: 14px !important;
    line-height: 1.4 !important;
  }

  .words-block-limit.is-small {
    width: 100% !important;
    max-width: 100% !important;
    min-height: auto !important;
    padding: 0 !important;
    display: flex !important;
  }

  .words-block-limit.is-small .button-link {
    width: 100% !important;
    justify-content: center !important;
    min-height: 46px !important;
    padding: 0.75rem 1.5rem !important;
    border-radius: 8px !important;
    background: #1f1a17 !important;
    color: #ffffff !important;
  }

  .words-block-limit.is-small .button-link .button-text {
    color: #ffffff !important;
    font-weight: 600 !important;
    font-size: 14px !important;
  }

  .words-big-img {
    display: none !important;
  }

  .testimonial-nav-arrows {
    justify-content: center !important;
    margin-top: 1.75rem !important;
  }
}

/* Desktop Specific (>= 992px) */
@media screen and (min-width: 992px) {
  .words-items .site-grid.is-flex-mob {
    display: grid !important;
    grid-template-columns: 280px 1fr 340px !important;
    gap: 3rem !important;
    align-items: center !important;
    width: 100% !important;
    max-width: 1380px !important;
    margin: 0 auto !important;
  }

  .words-project {
    width: 100% !important;
    height: 380px !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 12px 32px rgba(0,0,0,0.08) !important;
  }

  .words-testi-block {
    width: 100% !important;
    height: auto !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    gap: 1.25rem !important;
  }

  .words-big-img {
    width: 100% !important;
    height: 380px !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 12px 32px rgba(0,0,0,0.08) !important;
    display: block !important;
  }
}
`;

// 5. Footer Responsive Architecture & Clean Alignment
const footerCSS = `
/* ==========================================================================
   FOOTER SECTION ARCHITECTURAL REDESIGN (MOBILE & DESKTOP ALIGNMENT)
   ========================================================================== */
.section_footer {
  background-color: #ede8e3 !important;
  color: #1f1a17 !important;
  padding: 4rem 0 2.5rem !important;
  position: relative !important;
  border-top: 1px solid rgba(85, 72, 63, 0.15) !important;
  width: 100% !important;
}

.footer-line {
  display: none !important;
}

.footer-container {
  width: 100% !important;
  max-width: 1380px !important;
  margin: 0 auto !important;
}

/* Footer CTA Block */
.footer-cta-block {
  display: flex !important;
  flex-direction: column !important;
  gap: 1rem !important;
}

.footer-cta-block h2 {
  font-family: 'Cormorant Garamond', Georgia, serif !important;
  font-size: clamp(26px, 3vw, 40px) !important;
  font-weight: 600 !important;
  line-height: 1.2 !important;
  color: #1f1a17 !important;
}

.footer-cta-block .button-link {
  align-self: flex-start !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 0.75rem !important;
  padding: 0.85rem 1.85rem !important;
  min-height: 48px !important;
  border-radius: 999px !important;
  background: #1f1a17 !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  font-size: 14.5px !important;
  text-decoration: none !important;
  box-shadow: 0 4px 16px rgba(31, 26, 23, 0.15) !important;
  transition: all 0.25s ease !important;
}

.footer-cta-block .button-link:hover {
  background: #382f29 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 20px rgba(31, 26, 23, 0.25) !important;
}

.footer-cta-block .button-link .button-text {
  color: #ffffff !important;
}

/* Footer Large Brand Name */
.footer-logo {
  padding: 2.5rem 0 !important;
  text-align: center !important;
  width: 100% !important;
  border-top: 1px solid rgba(85, 72, 63, 0.12) !important;
  border-bottom: 1px solid rgba(85, 72, 63, 0.12) !important;
  margin: 2.5rem 0 2rem !important;
}

.footer-logo span {
  font-family: 'Cormorant Garamond', Georgia, serif !important;
  font-size: clamp(38px, 9vw, 120px) !important;
  font-weight: 700 !important;
  letter-spacing: 0.15em !important;
  text-transform: uppercase !important;
  color: #1f1a17 !important;
  display: block !important;
  line-height: 1 !important;
}

/* Links & Tap Targets */
.footer-links {
  display: inline-flex !important;
  align-items: center !important;
  min-height: 44px !important;
  color: #443b35 !important;
  font-size: 14.5px !important;
  text-decoration: none !important;
  transition: color 0.2s ease !important;
}

.footer-links:hover,
.footer-links:focus-visible {
  color: #1f1a17 !important;
  text-decoration: underline !important;
}

/* Mobile & Tablet (< 992px) */
@media screen and (max-width: 991px) {
  .section_footer {
    padding: 3rem 1.25rem 2rem !important;
  }

  .site-grid.is-footer {
    display: flex !important;
    flex-direction: column !important;
    gap: 2rem !important;
  }

  .footer-blocks {
    display: flex !important;
    flex-direction: column !important;
    gap: 0.5rem !important;
    text-align: left !important;
    align-items: flex-start !important;
  }

  .footer-blocks.right-align-mob {
    text-align: left !important;
    align-items: flex-start !important;
  }

  .footer-cta-block {
    order: 1 !important;
  }

  .footer-logo {
    order: 2 !important;
    margin: 1.5rem 0 !important;
    padding: 1.75rem 0 !important;
  }

  #w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0 {
    order: 3 !important; /* Contact info */
  }

  #w-node-a1d2eda9-629d-e00b-cd7c-da86bf7750f9-966a37a0 {
    order: 4 !important; /* Social links */
  }

  .footer-bottom-content {
    order: 5 !important;
    width: 100% !important;
    margin-top: 1.5rem !important;
    padding-top: 1.5rem !important;
    border-top: 1px solid rgba(85, 72, 63, 0.12) !important;
  }

  .footer-bottom-group .footer-blocks {
    display: flex !important;
    flex-wrap: wrap !important;
    flex-direction: row !important;
    gap: 0.5rem 1.25rem !important;
    margin-bottom: 1.25rem !important;
  }

  #footerLoc {
    font-size: 13.5px !important;
    color: #6e6259 !important;
    line-height: 1.5 !important;
    margin-bottom: 1rem !important;
  }

  .footer-bottom-end {
    display: flex !important;
    flex-direction: column !important;
    gap: 0.35rem !important;
    font-size: 12.5px !important;
    color: #786c63 !important;
  }
}

/* Desktop (>= 992px) */
@media screen and (min-width: 992px) {
  .site-grid.is-footer {
    display: grid !important;
    grid-template-columns: 1fr 1.5fr 2fr !important;
    gap: 3rem !important;
    align-items: flex-start !important;
  }

  .footer-cta-block {
    grid-column: 3 !important;
    grid-row: 1 !important;
  }

  #w-node-a1d2eda9-629d-e00b-cd7c-da86bf7750f9-966a37a0 {
    grid-column: 1 !important;
    grid-row: 1 !important;
  }

  #w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0 {
    grid-column: 2 !important;
    grid-row: 1 !important;
  }

  .footer-logo {
    grid-column: 1 / -1 !important;
    grid-row: 2 !important;
  }

  .footer-bottom-content {
    grid-column: 1 / -1 !important;
    grid-row: 3 !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-start !important;
    gap: 2rem !important;
    width: 100% !important;
  }

  .footer-bottom-group {
    display: flex !important;
    flex-direction: column !important;
    gap: 0.75rem !important;
  }

  .footer-bottom-group .footer-blocks {
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: wrap !important;
    gap: 0.5rem 1.5rem !important;
  }

  .footer-bottom-end {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-end !important;
    gap: 0.35rem !important;
    text-align: right !important;
  }
}
`;

// 6. Ambientes Selecionados (Zero Overlap Guarantee)
const featuredSafeguardCSS = `
/* ==========================================================================
   AMBIENTES SELECIONADOS: ABSOLUTE ZERO OVERLAP SAFEGUARD
   ========================================================================== */
@media screen and (min-width: 992px) {
  .section-beidge {
    position: relative !important;
    padding-top: 3rem !important;
  }

  .featured-heading {
    position: absolute !important;
    top: 60px !important;
    left: 0 !important;
    width: 100% !important;
    z-index: 5 !important;
    pointer-events: none !important;
  }

  .featured-label {
    pointer-events: auto !important;
    max-width: 300px !important;
  }

  .featured-label p {
    max-width: 280px !important;
    font-size: 13.5px !important;
    line-height: 1.55 !important;
    color: #6e6259 !important;
  }

  .featured-grid .site-grid {
    display: grid !important;
    grid-template-columns: 240px 1fr 280px !important;
    gap: 2rem !important;
    align-items: center !important;
    width: 100% !important;
  }

  .featured-image-wrap {
    position: absolute !important;
    inset: 0% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    pointer-events: none !important;
    z-index: 3 !important;
  }

  .featured-image {
    max-width: min(28rem, 30vw) !important;
    max-height: 54vh !important;
    aspect-ratio: 9/12 !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    box-shadow: 0 16px 40px rgba(0,0,0,0.12) !important;
  }
}
`;

// Append CSS rules into #sellu-mobile-excellence
const targetTag = '</style id="sellu-mobile-excellence">'; // or end of tag
const marker = '/* ==========================================================================';
const styleEnd = '</style>\n\n</head>';

// Replace in html
html = html.replace('</head>', `<style id="sellu-footer-responsive-excellence">
${arrowSafetyCSS}
${testimonialsCSS}
${footerCSS}
${featuredSafeguardCSS}
</style>
</head>`);

fs.writeFileSync('clones/marcearia/Sellu/index.html', html, 'utf8');
console.log('Applied footer and responsive fixes successfully!');
