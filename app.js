    // Question no 1....Answer

let productName = "Laptop";
let price = 999.99;
let inStock = true;

console.log(productName, price, inStock);

    // Question no 2....Answer


console.log(27 % 4);       
console.log(12 ** 2);      
let num1 = 8;
console.log(++num1);       
let num2 = 15;
num2 -= 2;
console.log(num2);        

    // Question no 3....Answer


let firstName = "alex";
let lastName = "SMITH";
let fullName = firstName + " " + lastName;

let properCase = fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();

console.log(properCase);
console.log("Length:", properCase.length);

    // Question no 4....Answer


let temperature = 25;

if (temperature > 30) {
  console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("Pleasant day");
} else {
  console.log("Cold day");
}

    // Question no 5....Answer


console.log(15 === "15");                 
console.log(20 > 15 && 20 < 25);         
console.log(10 !== 10 || 5 > 3);          

    // Question no 6....Answer


let colors = ["red", "green", "blue"];
colors.push("yellow");        
colors.shift();               
colors.splice(1, 0, "purple"); 

console.log(colors);
console.log("Length:", colors.length);

    // Question no 7....Answer


let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2, 1); 
fruits.splice(2, 1, "dragonfruit"); 
let middle = fruits.slice(1, 4); 

console.log(fruits);
console.log(middle);

    // Question no 8....Answer


let sum = 0;
for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  if (i === 9) break;
  console.log(i);
  sum += i;
}
console.log("Sum:", sum);

    // Question no 9....Answer


for (let i = 1; i <= 5; i++) {
  let pattern = "";
  for (let j = 1; j <= i; j++) {
    pattern += "*";
  }
  console.log(pattern);
}

    // Question no 10....Answer


let text = "The quick brown fox jumps over the lazy dog";
console.log(text.indexOf("fox"));                
console.log(text.substring(10, 19));             
console.log(text.includes("dog"));               
console.log(text.charAt(10));                   

    // Question no 11....Answer


let sentence = "I love JavaScript and JavaScript is awesome";
console.log(sentence.replace("JavaScript", "coding")); 
console.log(sentence.replace(/JavaScript/g, "JS")); 
console.log(sentence.replace("awesome", "AWESOME"));

    // Question no 12....Answer


let num = 123.456789;
console.log(num.toFixed(2));       
console.log(Math.round(num));      
console.log(Math.floor(num));      
console.log(Math.ceil(num));       
console.log(num.toFixed(4));       

    // Question no 13....Answer


console.log(Math.floor(Math.random() * 100) + 1); 
console.log(Math.random().toFixed(3)); 
console.log(Math.floor(Math.random() * (75 - 50 + 1)) + 50);

    // Question no 14....Answer


console.log(Number("123")); 
console.log(parseFloat("45.67")); 
console.log(String(789)); 
console.log(Boolean("true")); 

    // Question no 15....Answer


let now = new Date();
console.log(now.getFullYear(), now.getMonth(), now.getDate());
console.log(now.getHours());
console.log(now.toISOString().split("T")[0]);
let christmas = new Date(2024, 11, 25);
console.log(christmas);

    // Question no 16....Answer


function calculate(a, b, operator) {
  if (operator === "/" && b === 0) return "Error: Division by zero";
  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    default: return "Invalid operator";
  }
}
console.log(calculate(10, 5, "+"));

    // Question no 17....Answer


let globalCounter = 0;

function incrementCounter() {
  let globalCounter = 0; 
  globalCounter++;
  window.globalCounter++; 
  console.log("Local:", globalCounter, "Global:", window.globalCounter);
}

incrementCounter();
incrementCounter();

    // Question no 18....Answer


function getDay(num) {
  switch(num) {
    case 0: return "Sunday";
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    default: return "Invalid day";
  }
}
console.log(getDay(3));

    // Question no 19....Answer


let count = 10;
while (count >= 1) {
  console.log(count);
  count--;
}
console.log("Blast off!");

let n = 5, fact = 1;
while (n > 0) {
  fact *= n;
  n--;
}
console.log("Factorial:", fact);

    // Question no 20....Answer


let enteredPassword = "";
let attempts = 0;

do {
  attempts++;
  enteredPassword = attempts === 3 ? "secret123" : ""; 
} while (enteredPassword !== "secret123" && attempts < 5);

console.log("Attempts:", attempts, "Password:", enteredPassword);

    // Question no 21....Answer


let numbers = [12, 45, 78, 23, 56, 89, 34];

let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) max = numbers[i];
}
console.log("Max:", max);

let sum2 = 0;
for (let i = 0; i < numbers.length; i++) sum2 += numbers[i];
console.log("Average:", sum2 / numbers.length);

let greater50 = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 50) greater50.push(numbers[i]);
}
console.log(greater50);

let reversed = [];
for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}
console.log(reversed);

    // Question no 22....Answer


function handleClick() {
  let username = document.getElementById("username").value;
  if (username === "") {
    alert("Username cannot be empty!");
  } else {
    document.getElementById("greeting").innerText = "Welcome, " + username + "!";
    document.getElementById("username").value = "";
  }
}

    // Question no 23....Answer


function validateForm(email, password) {
  if (!email.includes("@")) return "Error: Invalid email";
  if (password.length < 8) return "Error: Password too short";
  return true;
}

console.log(validateForm("test@mail.com", "12345678"));
console.log(validateForm("testmail.com", "12345678"));
console.log(validateForm("test@mail.com", "1234"));

    // Question no 24....Answer


function convertTemperature(temp, unit) {
  if (unit === "C") {
    return ((temp * 9/5) + 32).toFixed(1);
  } else if (unit === "F") {
    return ((temp - 32) * 5/9).toFixed(1);
  } else {
    return "Invalid unit";
  }
}

console.log(convertTemperature(25, "C")); 
console.log(convertTemperature(77, "F")); 

    // Question no 25....Answer


let cart = [];

function addItem(name, price) {
  cart.push({ name, price });
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function applyDiscount(percent) {
  let total = calculateTotal();
  return (total - (total * (percent / 100))).toFixed(2);
}

function listItems() {
  return cart.map(item => item.name);
}

addItem("Laptop", 999.99);
addItem("Mouse", 49.99);
addItem("Keyboard", 79.99);

console.log("Cart:", cart);
console.log("Total:", calculateTotal());
console.log("After 10% discount:", applyDiscount(10));
console.log("Items:", listItems());

removeItem("Mouse");
console.log("Cart after removal:", cart);

