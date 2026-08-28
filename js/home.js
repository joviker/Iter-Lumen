/* HOME: inicia a animação CSS e troca de página ao final. */
const portal = document.querySelector("#enter-portal");
let transitionStarted = false;

function enterRoadmaps() {
  if (transitionStarted) return;
  transitionStarted = true;
  document.body.classList.add("is-entering");
  portal.disabled = true;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => { window.location.href = "./roadmaps.html"; }, reduceMotion ? 180 : 1250);
}

portal.addEventListener("click", enterRoadmaps);
