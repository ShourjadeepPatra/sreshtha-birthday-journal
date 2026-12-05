
const openJournalButton = document.getElementById("openJournal");
const entryPage = document.getElementById("entry");
const journal = document.getElementById("journal");

openJournalButton.addEventListener("click", () => {
  const flame = document.querySelector(".flame");

  if (flame) {
    flame.style.animation = "candleOut 0.4s forwards";
  }

  openJournalButton.disabled = true;

  setTimeout(() => {
    entryPage.classList.add("leaving");

    setTimeout(() => {
      entryPage.classList.add("hidden");
      journal.classList.remove("hidden");
      journal.classList.add("revealing");

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      journal.setAttribute("tabindex", "-1");
      journal.focus();
    }, 650);
  }, 350);
});


// Chapter menu
const menuToggle = document.getElementById("menuToggle");
const chapterMenu = document.getElementById("chapterMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = chapterMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

chapterMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    chapterMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// Close chapter menu when clicking outside it
document.addEventListener("click", event => {
  if (
    !chapterMenu.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    chapterMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
