const fiches = document.querySelectorAll('#liste-bouquets > li');
const filtres = document.querySelector('#filtres');
const boutons = filtres.querySelectorAll('button[data-occasion]');

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button[data-occasion]');
  if (!bouton) return;

  const occasion = bouton.dataset.occasion;
  boutons.forEach((filtre) => filtre.setAttribute('aria-pressed', filtre === bouton));
  fiches.forEach((fiche) => {
    fiche.hidden = occasion !== 'toutes' && !fiche.dataset.occasions.split(' ').includes(occasion);
  });
});

filtres.hidden = false;
