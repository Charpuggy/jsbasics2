// Javascript Basics

console.log("Hello World!");

// Variables
    let a = "Hoody!";

    console.log(a);


    const interestRate = 0.3;
    //let interestRate = 0.5;\
    console.log(interestRate);
    let person = {
    fname: 'Henry',
    lname: 'Smith',
    age: 23
};
console.log(person);
person.fname = 'John';
console.log(person);
person['fname'] = 'Charlie';
console.log(person);

//arrays 

let selectedColors = ['red', 'blue', 'purple', 'green'];
console.log(selectedColors);
console.log(selectedColors[3]);

//functions

function greet(firstname, lastname) {
    console.log('Hello, my name is ' + firstname + ' ' + lastname);
}
greet('Henry', 'Smith');

function square(incomingnumber) {
    return incomingnumber * incomingnumber;
}
console.log(square(8));
