//** 01 - body element(tag) select */
const body = document.querySelector("body");

//** 02 - SetColor Function */
const setColor = (color) =>{
    body.style.backgroundColor = color;
    body.style.transition = "background-color 0.5s ease-in";
}

//** Set Random Color */
const setRandomColor = () => {
    // generate random number -> 0 to 1
    const red = Math.round(Math.random()*255); 
    const green = Math.round(Math.random()*255); 
    const blue = Math.round(Math.random()*255); 

    // set RGB color rgb(255,255,255)
    const randomColor = `rgb(${red}, ${green}, ${blue})`;

    body.style.backgroundColor = randomColor;
    body.style.transition = "background-color 0.5s ease";
    console.log("Random Color:", randomColor);
}