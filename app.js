// task 1

// function onlyNums(str) {
//     return /^\d+$/.test(str);
// }

// console.log(onlyNums("12345"));

// task 2

// const message = setInterval(() => {
//   console.log("Коко шнейне");
  
// }, 1000);

// task 3

// let id = 1;

// const stopAtTen = setInterval(() => {
//   console.log(`Прошла секунда ${id}`);
//   if (id >= 10) {
//     clearInterval(stopAtTen);
//   }
//   id++;
// }, 1000);

// task 4

// const circle = document.querySelector(".task4")

// circle.onclick = () => {
//     circle.classList.toggle("modif")
// }

// task 5

const xhr = new XMLHttpRequest();

xhr.open("GET", "keys.json");

xhr.onload = function () {
    console.log(JSON.parse(xhr.responseText));
};

xhr.send();