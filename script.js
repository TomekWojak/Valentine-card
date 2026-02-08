const yesBtn = document.querySelector(".yes");
const noBtn = document.querySelector(".no");
let counter = 0;

const handleNoBtn = (e) => {
	counter++;
	let text = document.querySelector(".text");
	let btnSize = e.target.getBoundingClientRect();

	let randomX = 20 + Math.floor(Math.random() * 80);
	let randomY = 20 + Math.floor(Math.random() * 60);

	e.target.style.top = `calc(${randomY}% - ${btnSize.height}px)`;
	e.target.style.right = `calc(${randomX}% - ${btnSize.width}px)`;

	if (counter === 4) {
		noBtn.classList.add("element");
		setTimeout(changeBtn, 2000);
		setTimeout(() => {
			noBtn.style.display = "none";
		}, 2500);
		text.textContent = "I tak wiesz, jaka jest odpowiedź ❤️";
	} else if (counter === 1) {
		text.textContent = "Ej… na pewno? 🥺";
	} else if (counter === 2) {
		text.textContent = "Serio serio? Zastanów się jeszcze";
	} else if (counter === 3) {
		text.textContent = "Okej… ale wiedz, że i tak jesteś moją walentynką 😌";
	}
};

const handleYesBtn = () => {
	document.querySelector(".box").style.display = "none";
	document.querySelector(".finalbox").classList.remove("hidden");
};

noBtn.addEventListener("touchstart", (e) => handleNoBtn(e));
const audio = document.getElementById("clickSound");

yesBtn.addEventListener("click", (e) => {
	handleYesBtn(e);
	setTimeout(() => {
		document.querySelector(".finalbox").classList.add("active");
		audio.currentTime = 0;
		audio.play();
	}, 500);
	setTimeout(() => {
		document.querySelector(".finalbox").classList.remove("active");
	}, 5000);
});

const changeBtn = () => {
	yesBtn.style.width = "100%";
	yesBtn.style.height = "100%";
	yesBtn.style.left = "0";
	yesBtn.style.bottom = "0";
	yesBtn.style.fontSize = "5rem";
};
