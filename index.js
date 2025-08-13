const button = document.getElementById("btn");
const textField = document.getElementById("textField");
button.addEventListener("click", () => {
    button.textContent = textField.value;
});


const image = document.getElementById("img");
image.src = "./img-two.jpg"; 

const link = document.getElementById("link");
const linkImg = document.getElementById("linkImage");
link.href = "https://edu.goiteens.com/";
linkImg.alt = "Опис зображення";

const list = document.getElementById("list");
const firstItem = list.firstElementChild;
firstItem.textContent = "Новий текст";
