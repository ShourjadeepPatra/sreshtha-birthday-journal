
const envelope = document.getElementById("envelope");
const openEnvelopeButton = document.getElementById("openEnvelope");
const letterContent = document.getElementById("letterContent");

function openLetter() {
  if (envelope.classList.contains("open")) {
    return;
  }

  envelope.classList.add("open");
  openEnvelopeButton.disabled = true;
  openEnvelopeButton.textContent = "Your letter is opening...";

  setTimeout(() => {
    letterContent.classList.remove("hidden");

    openEnvelopeButton.textContent = "A little letter, just for you ♡";

    letterContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 1100);
}

openEnvelopeButton.addEventListener("click", openLetter);

envelope.addEventListener("click", openLetter);
