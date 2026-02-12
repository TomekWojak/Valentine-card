const yesBtn = document.querySelector(".yes");

const handleYesBtn = () => {
	setTimeout(() => {
		document.querySelector(".box").style.display = "none";
		document.querySelector(".finalbox").classList.remove("hidden");
	}, 300);
};

const audio = document.getElementById("clickSound");

yesBtn.addEventListener("click", (e) => {
	handleYesBtn(e);
	setTimeout(() => {
		document.querySelector(".finalbox").classList.add("active");
		audio.currentTime = 0;
		audio.play();
	}, 600);
	setTimeout(() => {
		document.querySelector(".finalbox").classList.remove("active");
	}, 5000);
});
