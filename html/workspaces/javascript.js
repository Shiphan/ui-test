const option_selected_bg = document.getElementById("option-selected-bg");
const options = [...document.getElementById("options").getElementsByClassName("option-item")];
let selected_index = 0;
for (const [index, option] of options.entries()) {
	const anchor_name = `--option-${index}`;
	option.style.anchorName = anchor_name;
	if (index === selected_index) {
		option_selected_bg.style.positionAnchor = anchor_name;
		option.classList.add("option-selected");
		for (const arrow of [...option.getElementsByClassName("option-selected-arrow-left"), ...option.getElementsByClassName("option-selected-arrow-right")]) {
			arrow.classList.remove("hide");
		}
	}
	option.addEventListener("click", () => {
		const last_selcted_option = options[selected_index];
		selected_index = index;

		option_selected_bg.style.positionAnchor = anchor_name;

		last_selcted_option.classList.remove("option-selected");
		for (const arrow of [...last_selcted_option.getElementsByClassName("option-selected-arrow-left"), ...last_selcted_option.getElementsByClassName("option-selected-arrow-right")]) {
			arrow.classList.add("hide");
		}

		option.classList.add("option-selected");
		for (const arrow of [...option.getElementsByClassName("option-selected-arrow-left"), ...option.getElementsByClassName("option-selected-arrow-right")]) {
			arrow.classList.remove("hide");
		}
	});
}

