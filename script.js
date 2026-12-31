
function showMessage() {
  const message = document.getElementById("message");

  message.classList.remove("hidden");

  message.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function celebrate() {
  document.getElementById("finalMessage").innerHTML =
    "🎉🎉 HAPPY BIRTHDAY MAHMOUD!! 🎉🎉<br>" +
    "SHIKO! MARA3ESH! AMAR! ❤️";

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("span");

    confetti.innerHTML = ["🎉", "🎊", "❤️", "✨", "🎈"][
      Math.floor(Math.random() * 5)
    ];

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-30px";
    confetti.style.fontSize = "25px";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9999";

    document.body.appendChild(confetti);

    const duration = 2000 + Math.random() * 2000;

    confetti.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: "translateY(110vh) rotate(720deg)", opacity: 0 }
      ],
      {
        duration: duration,
        easing: "ease-in"
      }
    );

    setTimeout(() => confetti.remove(), duration);
  }
}
