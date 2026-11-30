const textcontent = document.querySelectorAll(".input");
const button = document.querySelector("button");
button.addEventListener("click", () => {
  textcontent.forEach((element) => {
    if (!element.value.trim()) {
      console.dir(element)
       element.style.backgroundColor = "yellow";
       element.style.backgroundImage = "url('./images/icon-error.svg')"
       element.style.backgroundPosition = "90% 50%";
    }
  });
});
