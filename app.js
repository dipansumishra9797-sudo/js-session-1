//2) About me page
const name = "Dipansu Mishra";
let age = 20;
const college = "Mirai School Of technlogy";
const city = "Bengaluru";

console.table({
    Name: name,
    Age: age,
    College: college,
    City: city,
});


//3) Temperature Converter from Celsius to Fahrenheit
const c = 37;
const f = c*9/5+32;
console.log(`${c}Celsius is equal to ${f}Fahrenheit`);


//4) Type Report

let fullName = "Dipansu";
let umar = 18;
let bigNum = 12345678901234567890n;
let isStudent = true;
let job;
let salary = null;
let id = Symbol("id");
let student = {
    name: "Dipansu",
    age: 20,
};

// Printing data types
console.log(typeof fullName);
console.log(typeof umar);
console.log(typeof largeNumber);
console.log(typeof isStudent);
console.log(typeof job);
console.log(typeof salary);
console.log(typeof id);
console.log(typeof student);

// null returns object because of a historical bug in JavaScript.


//5)coercion and equlity question
console.log("5" + 2);
console.log("5" - 2);
console.log(true + true);
console.log(false + 10);
console.log("10" == 10);
console.log("10" === 10);
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN == NaN);
console.log([] == false);
console.log([] == 0);
console.log(" " == 0);
console.log(true == "1");
console.log(0 == "0");
console.log([1, 2] == "1,2");