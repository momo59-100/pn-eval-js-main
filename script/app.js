const images = [
  './asset/image/image1.png',
  './asset/image/image2.webp',
  './asset/image/image3.webp'
];

const legendes = [
  `<p>Comme souvent, cette histoire commence dans une auberge...</p>
   <p>Celle-ci est miteuse, inquiètante, perdue au fin fond du marais sans retour, pas de quoi effrayer de vaillants aventuriers</p>`,

  `<p>La crypte se cachait au fond de la cave et d'inquiètants murmures s'en échappaient</p>
   <p>Prêts à en découdre, les aventuriers fourbirent leurs armes et grimoires.</p>`,

  `<p>La créature surgie des enfers se dressait devant les héros, dernier obstacle devant le trésor du nécromancien</p>
   <p>Le combat allait être sans merci!</p>`
];

const imageElement = document.getElementById('image');
const legendeElement = document.getElementById('legende');
const boutonSuivant = document.getElementById('suivant');

let index = 0;

function changerImage() {
  index++;
  if (index >= images.length) index = 0;

  imageElement.src = images[index];
  legendeElement.innerHTML = legendes[index]; 
}

boutonSuivant.addEventListener('click', changerImage);
