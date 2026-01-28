const options = [...document.getElementById("options").getElementsByClassName("option-item")];
for (const option of options) {
	const back = document.getElementById(`${option.id}-back`);
	back.addEventListener("click", () => {
		back.classList.add("hide");
		for (const child of option.getElementsByClassName("option-text")) {
			child.classList.add("hide");
		}
		for (const option of options) {
			option.classList.remove("hide");
		}
	});
	option.addEventListener("click", () => {
		back.classList.remove("hide");
		for (const child of option.getElementsByClassName("option-text")) {
			child.classList.remove("hide");
		}

		for (const other_option of options.filter((x) => x !== option)) {
			other_option.classList.add("hide");
		}
	});
}

