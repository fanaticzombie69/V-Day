function goBack() {
  window.history.back();
}

const seal = document.getElementById("waxSeal");
const overlay = document.getElementById("sealOverlay");
const letter = document.getElementById("letterPaper");

if (seal) {
  seal.addEventListener("click", () => {
    overlay.style.opacity = "0";
    setTimeout(() => {
      overlay.style.display = "none";
      letter.classList.add("revealed");
    }, 900);
  });
}
