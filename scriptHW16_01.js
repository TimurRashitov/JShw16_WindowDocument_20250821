/*
Создайте функцию, которая позволит пользователю вводить строки (используйте prompt), и добавляет эти строки на HTML страницу Вариант чуть сложнее: добавляет в виде списка <ol>
*/

const div1 = document.getElementById("div1");
console.dir(div1);
div1.style.border = "1px solid black";

function addStr() {
    while (true) {
        let input = prompt("Введите строку или отмените ввод, чтобы закончить");
        if (input === null || input.trim() === ""){
            break;
        }
        const newNodeStr = document.createTextNode(input);
        const newP = document.createElement("p");
        newP.appendChild(newNodeStr);
        newP.style.border = "1px solid red";
        newP.style.color = "blue";
        div1.appendChild(newP);
    }
}
addStr();







