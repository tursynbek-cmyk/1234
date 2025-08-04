const noBtn = document.getElementById("nooo");
const yesBtn = document.getElementById("yessir");

noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random() * window.innerHeight + "px";
    noBtn.style.left = Math.random() * window.innerWidth + "px";
});

yesBtn.addEventListener("click", () => {
    alert("Ура!💘 Будет весело!!");
});