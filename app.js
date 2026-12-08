// //2) About me page
// const name = "Dipansu Mishra";
// let age = 20;
// const college = "Mirai School Of technlogy";
// const city = "Bengaluru";

// console.table({
//     Name: name,
//     Age: age,
//     College: college,
//     City: city,
// });


// //3) Temperature Converter from Celsius to Fahrenheit
// const c = 37;
// const f = c*9/5+32;
// console.log(`${c}Celsius is equal to ${f}Fahrenheit`);


// //4) Type Report

// let fullName = "Dipansu";
// let umar = 18;
// let bigNum = 12345678901234567890n;
// let isStudent = true;
// let job;
// let salary = null;
// let id = Symbol("id");
// let student = {
//     name: "Dipansu",
//     age: 20,
// };

// // Printing data types
// console.log(typeof fullName);
// console.log(typeof umar);
// console.log(typeof largeNumber);
// console.log(typeof isStudent);
// console.log(typeof job);
// console.log(typeof salary);
// console.log(typeof id);
// console.log(typeof student);

// // null returns object because of a historical bug in JavaScript.


// //5)coercion and equlity question
// console.log("5" + 2);
// console.log("5" - 2);
// console.log(true + true);
// console.log(false + 10);
// console.log("10" == 10);
// console.log("10" === 10);
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(NaN == NaN);
// console.log([] == false);
// console.log([] == 0);
// console.log(" " == 0);
// console.log(true == "1");
// console.log(0 == "0");
// console.log([1, 2] == "1,2");

//1) REVERSE OF A NUMBER
let num = 498
let reverse = 0
while(num>0){
    reverse=reverse*10+Math.floor(num%10);
    num=Math.floor(num/10);
}
console.log(reverse);



//2) CONVERT DAYS INTO YEARS MONTHS AND DAYS
let days=800;
let year=Math.floor(days/365);
let remDay=days%365;
let week=Math.floor(remDay/7);
let rem=remDay%7;
console.log(`${year} year ${week} weeks ${rem} days`);



//3)CONVER CM INTO KM M AND CM
let cm=125430;
let km = Math.floor(cm/100000);
let remkm = cm%100000;
let m=Math.floor(remkm/100);
let rems = remkm%100;
console.log(`${km} KM ${m} M ${rems} CM`)



// 4) DISTANCE BETWEEN TWO POINTS
const x1=1
const y1=2
const x2=4
const y2=6
const dist = Math.sqrt((x2-x1)**2+(y2-y1)**2);
console.log(dist);



// 5) SWAPPING A VARIABLE WITHOUT USING THIRD VARIABLE
let a=10;
let b=20;
 a=a+b;
 b=a-b;
 a=a-b;
console.log(a,b);



// 6) SUM OF LAST TWO DIGIT IS EVEN OR ODD;
let numb=1224;
let sum=0;
for(i=1;i<=2;i++){
   sum=sum+Math.floor(numb%10);
   numb=Math.floor(numb/10);
}
if(sum%2==0)console.log("EVEN");
else console.log("ODD");



// 7) AVERAGE SPEED OF A ROUND TRIP
const v1 = 60;
const v2 = 40;
const averageSpeed = (2*v1*v2)/(v1+v2);
console.log(averageSpeed);