let div = document.createElement(`div`);
let mindiv = document.createElement(`div`);
let h3 = document.createElement(`h3`);
let buttonNav = document.createElement(`button`);
let p = document.createElement(`p`);
let button = document.querySelector(`.show`);
let container = document.querySelector(`.container`);
let body = document.querySelector(`body`);
document.body.append(div);
div.append(mindiv);

button.addEventListener(`click`, () => {
  container.classList.add(`show1`);
  div.classList.remove(`show1`);
  body.classList.add(`overlay`);
  div.style.transition = "all 1.1s";
  div.style.bottom = `0px`;
});

buttonNav.addEventListener(`click`, () => {
  container.classList.remove(`show1`);
  div.classList.add(`show1`);
  body.classList.remove(`overlay`);
});

mindiv.classList.add(`mincon`);
div.classList.add(`con`);
div.classList.add(`show1`);

buttonNav.classList.add(`barbtn`);
p.classList.add(`dec`);
h3.classList.add(`h3bar`);
mindiv.append(h3);
mindiv.append(buttonNav);

h3.textContent = "David Laid";
buttonNav.innerHTML = `<i class="fa-solid fa-xmark"></i>`;

p.textContent = `David Laid is a popular Estonian-American fitness influencer, bodybuilder, and YouTuber known for his dramatic physique transformation from a skinny teen to a muscular figure, inspiring millions with content on aesthetics, strength training, and overcoming personal struggles like bullying. He's a sponsored athlete (Gymshark), shares fitness vlogs and workout content, and emphasizes mindset and self-worth beyond just looks. `;
mindiv.append(p);
