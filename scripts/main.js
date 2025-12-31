document.addEventListener("DOMContentLoaded", init)

function init() {
    const diceElement = document.getElementById("dice")
    const containerElement = document.querySelector(".container")

    let random = 1

    diceElement.addEventListener("click", () => {
        diceElement.classList.add("black")
        diceElement.classList.add("animate")
        containerElement.classList.add("black")

        random = getNumber()
        diceElement.innerHTML = ""

        let gridAreas = countGridArea(random)

        for (let i = 1; i <= random; i++) {
            let dot = new Dot("dot_"+i)
            dot.element.classList.add(gridAreas[i-1])
            diceElement.append(dot.element)
        }
        
        setTimeout(() => {
            diceElement.classList.remove("black")
            diceElement.classList.remove("animate")
            containerElement.classList.remove("black")
        }, 2000)
    })
}

class Dot {
    constructor(id = "dot_1") {
        this.element = document.createElement("div")
        this.element.className = "dot"
        this.element.id = id
    }
}

function getNumber() {
    return Math.floor(Math.random()*6) + 1
}

function countGridArea(numberOfDots) {
    switch(numberOfDots){
        case 1: return ["m_m"]
        case 2: return ["l_t", "r_b"]
        case 3: return ["l_t", "m_m", "r_b"]
        case 4: return ["l_t", "r_t", "l_b", "r_b"]
        case 5: return ["l_t", "r_t", "l_b", "r_b", "m_m"]
        case 6: return ["l_t", "l_m", "l_b", "r_t", "r_m", "r_b"]
    }
}