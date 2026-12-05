document.addEventListener("DOMContentLoaded", () => {
  const players = Array.from(document.querySelectorAll(".music-player"));

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const updatePlayer = (player) => {
    const audio = player.querySelector("audio");
    const slider = player.querySelector(".progress-slider");
    const current = player.querySelector(".current-time");
    const duration = player.querySelector(".duration");
    if (!audio || !slider || !current || !duration) return;

    const total = audio.duration;
    const progress = Number.isFinite(total) && total > 0
      ? (audio.currentTime / total) * 100
      : 0;

    slider.value = String(progress);
    slider.style.setProperty("--progress", `${progress}%`);
    slider.disabled = !(Number.isFinite(total) && total > 0);
    current.textContent = formatTime(audio.currentTime);
    duration.textContent = Number.isFinite(total) && total > 0
      ? formatTime(total)
      : "--:--";
  };

  const setButtonState = (button, playing) => {
    button.textContent = playing ? "Ⅱ" : "▶";
    button.setAttribute("aria-label", playing ? "Pause song" : "Play song");
    button.classList.toggle("is-playing", playing);
    button.removeAttribute("title");
  };

  players.forEach((player) => {
    const audio = player.querySelector("audio");
    const button = player.querySelector(".play-button");
    const slider = player.querySelector(".progress-slider");
    if (!audio || !button || !slider) return;

    audio.preload = "metadata";
    slider.disabled = true;

    ["loadedmetadata", "durationchange", "timeupdate", "seeked"].forEach((eventName) => {
      audio.addEventListener(eventName, () => updatePlayer(player));
    });

    audio.addEventListener("play", () => setButtonState(button, true));
    audio.addEventListener("pause", () => setButtonState(button, false));
    audio.addEventListener("ended", () => {
      audio.currentTime = 0;
      updatePlayer(player);
      setButtonState(button, false);
    });

    audio.addEventListener("error", () => {
      setButtonState(button, false);
      button.textContent = "!";
      button.title = `Couldn't load: ${audio.getAttribute("src")}`;
      console.error("Audio error", {
        src: audio.currentSrc || audio.src,
        code: audio.error?.code,
        message: audio.error?.message
      });
    });

    button.addEventListener("click", async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }

      // Pause every other track before starting this one.
      players.forEach((otherPlayer) => {
        const otherAudio = otherPlayer.querySelector("audio");
        if (otherAudio && otherAudio !== audio) otherAudio.pause();
      });

      try {
        // load() retries metadata loading if the browser has not requested the file yet.
        if (audio.readyState === HTMLMediaElement.HAVE_NOTHING) audio.load();
        await audio.play();
      } catch (error) {
        console.error("Playback failed:", audio.currentSrc || audio.src, error);
        button.textContent = "!";
        button.title = `${error.name}: ${error.message}`;
      }
    });

    slider.addEventListener("input", () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      audio.currentTime = (Number(slider.value) / 100) * audio.duration;
      updatePlayer(player);
    });

    updatePlayer(player);
  });
});
