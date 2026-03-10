const vminInput = document.getElementById("vmin");
const vmaxInput = document.getElementById("vmax");
const fminInput = document.getElementById("fmin");
const fmaxInput = document.getElementById("fmax");

const slopeEl = document.getElementById("slope");
const vwEl = document.getElementById("vw");
const baseEl = document.getElementById("base");
const clampEl = document.getElementById("clampResult");

document.getElementById("calculate").addEventListener("click", () => {
  const Vmin = parseFloat(vminInput.value);
  const Vmax = parseFloat(vmaxInput.value);
  const Fmin = parseFloat(fminInput.value);
  const Fmax = parseFloat(fmaxInput.value);

  if (Vmax <= Vmin || Fmax <= Fmin) {
    clampEl.textContent = "⚠️ Revisa los valores: los máximos deben ser mayores que los mínimos";
    return;
  }

  const deltaF = Fmax - Fmin;
  const deltaV = Vmax - Vmin;

  const slope = deltaF / deltaV;
  const vwValue = slope * 100;
  const base = Fmin - slope * Vmin;

  slopeEl.textContent = slope.toFixed(5);
  vwEl.textContent = vwValue.toFixed(3) + "vw";
  baseEl.textContent = base.toFixed(2) + "px";

  clampEl.textContent =
    `font-size: clamp(${Fmin}px, ${base.toFixed(2)}px + ${vwValue.toFixed(3)}vw, ${Fmax}px);`;
});