/*
Create the divs using JavaScript.
Don’t try to create them by hand by copying and pasting them in your HTML file!
*/

let body = document.querySelector("body")

let container = document.createElement("div");
container.classList.add("container");
body.appendChild(container);


for (i = 1; i <= 256; i++){
    let pixel = document.createElement("div");
    container.appendChild(pixel);
    pixel.setAttribute("id", `pixel-${i}`);
    pixel.classList.add("pixels");
};

/*
Set up a “hover” effect so that the grid divs change color when your mouse passes over them,
leaving a (pixelated) trail through your grid like a pen would.
*/

let activePixel = document.querySelectorAll(".pixels");

activePixel.forEach((pixel) => {
    pixel.addEventListener("mouseenter", (event) => {
        event.currentTarget.classList.add("active");
    })
})



