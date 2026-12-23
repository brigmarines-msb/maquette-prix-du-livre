// Assemble la maquette en un seul fichier : node src/assemble.js <sortie.html> <vignettes|lignes>
// La page (src/page.html) reçoit les logos et les textes répétés, puis est incorporée dans la visionneuse (attribut srcdoc).
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const lire = (f) => fs.readFileSync(path.join(dir, f), 'utf8');

const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';
const plus = '<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="12" x2="20" y2="12"/><line class="v" x1="12" y1="4" x2="12" y2="20"/></svg>';
const lecture = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="none" stroke="#fff" stroke-width="2"/><path d="M25 21l19 11-19 11z" fill="#fff"/></svg>';

let page = lire('page.html');
const rempl = {
  PS_BLANC: lire('ps-blanc.svg'),
  PS_BLEU: lire('ps-bleu.svg'),
  PDL: lire('pdl-couleur.svg'),
  LOREM: lorem,
  PLUS: plus,
  LECTURE: lecture,
  COUV1: 'data:image/jpeg;base64,' + fs.readFileSync(path.join(dir, 'couverture-2026-1.jpg')).toString('base64'),
  COUV2: 'data:image/jpeg;base64,' + fs.readFileSync(path.join(dir, 'couverture-2026-2.jpg')).toString('base64'),
  VARIANTE: process.argv[3] || 'vignettes',
  COPYRIGHT: '© 2025 \u2014 Création agence Deux Quatre' // texte du pied de page du site actuel, repris tel quel
};
for (const k in rempl) page = page.split('{{' + k + '}}').join(rempl[k]);

const esc = page.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const sortie = lire('visionneuse.html').split('{{CADRE}}').join('srcdoc="' + esc + '"');
const cible = path.resolve(process.argv[2] || path.join(dir, '..', 'v2.html'));
fs.writeFileSync(cible, sortie);
// la page seule, pour les contrôles
fs.writeFileSync(path.join(dir, '..', '.page-seule.html'), page);
console.log(cible, sortie.length, 'octets ; reste de gabarit :', (sortie.match(/\{\{/g) || []).length);
