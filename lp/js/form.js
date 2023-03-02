let open_modal = document.querySelectorAll(".open_modal");
let close_modal = document.getElementById("close_modal");
let modal = document.getElementById("modal");
let body = document.getElementsByTagName("body")[0];
let feedbackForm = document.getElementById("form");


for (let i = 0; i < open_modal.length; i++) {
	open_modal[i].onclick = function () {
		modal.classList.add("modal_vis");
		body.classList.add("body_block");
	};
}
close_modal.onclick = function () {
		modal.classList.remove("modal_vis");
		body.classList.remove("body_block");
};

feedbackForm.addEventListener("submit", (e) => {
	// e.preventDefault();
	// console.log("submit");
	// const unixTime = Math.floor(Date.now() / 1000);
	// feedbackForm.append('time:', unixTime);
});
