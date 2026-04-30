const input = document.querySelector("input");
const list = document.querySelector(".list-items");
const button = document.querySelector("button");

button.addEventListener("click", () => {
    if (input.value === "") return; // prevent empty tasks

    const li = document.createElement("li");
    li.textContent = input.value;

    list.appendChild(li);

    input.value = ""; // clear input
});