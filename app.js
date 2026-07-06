// const fruits = ["Apple", "Banana", "Orange"];
// const [first, second] = fruits;

// console.log(first);
// console.log(second);


// const colors = ["Red", "Green", "Blue"];
// const [first, , third] = colors;

// console.log(first);
// console.log(third);


// const numbers = [10, 20, 30, 40, 50];
// const [first, ...remaining] = numbers;

// console.log(first);
// console.log(remaining);


// let a = 5;
// let b = 10;

// [a, b] = [b, a];

// console.log("a =", a);
// console.log("b =", b);



// const names = ["Ali"];
// const [first, second = "Ahmed"] = names;

// console.log(first);
// console.log(second);



// const data = ["HTML", ["CSS", "JavaScript"]];

// const [first, [second, third]] = data;

// console.log(first);
// console.log(second);
// console.log(third);



// const marks = [80, 90, 95];

// const [m1, m2, m3] = marks;

// console.log(m1);
// console.log(m2);
// console.log(m3);


// const user = {
//     name: "Hasan",
//     age: 23,
//     city: "Lahore"
// };

// const { name, age } = user;

// console.log(name);
// console.log(age);



// const student = {
//     name: "Ayesha",
//     class: "10th"
// };

// const {
//     name: studentName,
//     class: studentClass
// } = student;

// console.log(studentName);
// console.log(studentClass);



// const employee = {
//     name: "Ahmed"
// };

// const {
//     name,
//     salary = 50000
// } = employee;

// console.log(name);
// console.log(salary);




// const product = {
//     title: "Laptop",
//     price: 80000,
//     brand: "Dell"
// };

// const { title, price, brand } = product;

// console.log(title);
// console.log(price);
// console.log(brand);




// const account = {
//     username: "coder123",
//     email: "coder@gmail.com",
//     password: "12345"
// };

// const { email } = account;

// console.log(email);




// const company = {
//     employees: ["Ali", "Ahmed", "Sara"]
// };

// const {
//     employees: [emp1, emp2, emp3]
// } = company;

// console.log(emp1);
// console.log(emp2);
// console.log(emp3);




// const numbers = [1, 2, 3, 4, 5];

// const [first, second, ...rest] = numbers;

// console.log(first);
// console.log(second);
// console.log(rest);




// function sum(...numbers) {
//     return numbers.reduce((total, num) => total + num, 0);
// }

// console.log(sum(10, 20, 30, 40));




// const frontend = ["HTML", "CSS"];
// const backend = ["Node", "MongoDB"];

// const fullStack = [...frontend, ...backend];

// console.log(fullStack);




// const fruits = ["Apple", "Banana", "Orange"];

// const copy = [...fruits];

// console.log(copy);




// const user = {
//     name: "Hasan"
// };

// const details = {
//     age: 22,
//     city: "Lahore"
// };

// const merged = {
//     ...user,
//     ...details
// };

// console.log(merged);