let body = document.querySelector("body");

let button = document.createElement("button");
button.textContent = "Provide grid size: ";
body.append(button);


/*
Create the divs using JavaScript.
Don’t try to create them by hand by copying and pasting them in your HTML file!
*/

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


/*
Add a button on the top of the screen that will send the user a popup asking for the number of
squares per side for the new grid. Once entered, the existing grid should be removed, and a new
grid should be generated in the same total space as before (e.g., 960px wide) so that you’ve got a new sketch pad.
*/

button.addEventListener("click", () => {
    const gridSize = prompt("What grid space would you like: ");
    console.log(gridSize);
    document.querySelectorAll('.pixels').forEach(pixel => pixel.remove());

    for (i = 1; i <= gridSize * gridSize; i++){
        let pixel = document.createElement("div");
        container.appendChild(pixel);
        pixel.setAttribute("id", `pixel-${i}`);
        pixel.classList.add("pixels");
    };
    let activePixel = document.querySelectorAll(".pixels");
    activePixel.forEach((pixel) => {
    pixel.addEventListener("mouseenter", (event) => {
        event.currentTarget.classList.add("active");
    })
})

})

