/* Auto Modal */
window.onload = function () {
  setTimeout(() => {
    document.getElementById("modal").style.display = "block";
  }, 1500);
  typeWriter();
};

/* Close Modal */
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

/* Dark Mode */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* Music */
function toggleMusic() {
  let music = document.getElementById("rang leke on");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

/* Typewriter */
let text = "Wishing You Colorful Happiness and Success!";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  }
}

/* Celebration */
function celebrate() {
  /* Color Rain */
  for (let i = 0; i < 60; i++) {
    let color = document.createElement("div");
    color.classList.add("color");
    color.style.left = Math.random() * 100 + "vw";
    color.style.background = randomColor();
    color.style.animationDuration = Math.random() * 3 + 2 + "s";
    document.body.appendChild(color);
    setTimeout(() => {
      color.remove();
    }, 4000);
  }

  /* Fireworks */
  for (let i = 0; i < 25; i++) {
    let fire = document.createElement("div");
    fire.classList.add("firework");
    fire.style.left = Math.random() * 100 + "vw";
    fire.style.top = Math.random() * 100 + "vh";
    fire.style.background = randomColor();
    document.body.appendChild(fire);
    setTimeout(() => {
      fire.remove();
    }, 1000);
  }
}

/* Random Color */
function randomColor() {
  let colors = ["red", "yellow", "blue", "green", "pink", "orange", "purple"];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* WhatsApp Share */
function share() {
  let message = "Happy Holi To All My Friends! 🌈 From Jagannath 🎉";
  let url = "https://wa.me/?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}
