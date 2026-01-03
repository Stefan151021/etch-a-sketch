const containerDiv      = document.getElementById("containerDiv") as HTMLDivElement
const form              = document.getElementById("form") as HTMLFormElement
const randomBTN         = document.getElementById("randomColor") as HTMLButtonElement
const resetColorBTN     = document.getElementById("resetColorBtn") as HTMLButtonElement
const width:number      = 600
const MAX_HOVERS:number = 4

let colorValue:string = "#000"
let colorInput = document.getElementById("colorInput") as HTMLInputElement
let input = document.getElementById("input") as HTMLInputElement
let setRandomColor:boolean = true
let grid:number    = 16
let squareWidth:number  = width / grid


function createElement(){
   const newDiv = document.createElement("div")
    let count:number = 0

    newDiv.className = "divs"
    containerDiv?.appendChild(newDiv)

    newDiv.style.width = squareWidth  + "px"
    newDiv.style.height =squareWidth  + "px"


    newDiv.addEventListener("mouseover",() => {

        if (setRandomColor){
            const randomColorR:number = Math.floor(Math.random()*255)
            const randomColorG:number = Math.floor(Math.random()*255)
            const randomColorB:number = Math.floor(Math.random()*255)

            newDiv.style.backgroundColor = `rgb(${randomColorR},${randomColorG},${randomColorB})`
        } else {
            if (count < MAX_HOVERS){
                count++
                if (count ===1) {
                    newDiv.style.backgroundColor = colorValue
                } else {
                    newDiv.style.backgroundColor = "#000"

                }
            }
        }


    })
}
function createGrid(){
    for (let i = 0; i < grid * grid; i++) {
        createElement()
    }
}
function setGrid(e:Event){
    e.preventDefault()

    const newGridSize: number = Number(input.value)
    grid = newGridSize
    squareWidth = width / newGridSize
    document.querySelectorAll(".divs").forEach(div => div.remove());
    createGrid()
}
function randomColor(){
    setRandomColor = !setRandomColor

    if (setRandomColor){
        randomBTN.style.backgroundColor = "yellow"
    } else {
        randomBTN.style.backgroundColor = "grey"
    }
}
function pickedColor(){
    const vaule:string = colorInput.value
    colorValue = vaule
}
function resetColorsAndCount() {
    document.querySelectorAll<HTMLElement>(".divs").forEach(div => div.style.backgroundColor = "#fff")

}




form?.addEventListener("submit",setGrid)
randomBTN?.addEventListener("click",randomColor)
colorInput?.addEventListener("change",pickedColor)
resetColorBTN?.addEventListener("click",resetColorsAndCount)

createGrid()
console.log(colorValue);