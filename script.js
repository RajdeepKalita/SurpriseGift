function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
  
    heart.innerHTML = "❤";
  
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 4 + "s";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
  
    document.querySelector(".hearts-container").appendChild(heart);
  
    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
  
  setInterval(createHeart, 300);
  