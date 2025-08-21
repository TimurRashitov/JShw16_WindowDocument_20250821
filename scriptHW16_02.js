// в виде списка <ol>

const ol1 = document.getElementById("ol1");

function addLi() {
    while (true) {
        let input = prompt("Введите строку или отмените ввод, чтобы закончить");
        if (input === null || input.trim() === ""){
            break;
        }
        const newNodeStr = document.createTextNode(input);
        const newLi = document.createElement("li");
        newLi.appendChild(newNodeStr);
        newLi.style.fontStyle = "italic";
        newLi.style.color = "green";
        newLi.style.fontSize = "2rem"
        ol1.appendChild(newLi);
    }
}
addLi();