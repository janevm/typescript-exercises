//const apples: number=5;
//apples=10;  vaka kje ima issue poso const ne moze da se reassigne

let apples:number=5;
apples=10; // vaka e ok poso let moze da se reassigne   

let nothingMuch: null= null;
let nothing: undefined= undefined;

//built in objects
let now: Date= new Date();


//Array

let colors: string[]= ['red', 'green', 'blue'];
let myNumbers: number[]= [1,2,3];
let truths: boolean[]= [true, false, true];     


//Classes
class Car{  

}
let car: Car= new Car(); //instance of class Car

//Object literal
let point: {x: number; y: number}= {
    x: 10,
    y: 20
}; 

//Function
const logNumber: (i: number) => void = (i: number) => {
    console.log(i);
}//anottation for function that takes a number and returns nothing (void)
//posle void e funkcija koja prima number i ne vrakja nisto


//When to use annotations

//1) Function that returns the 'any' type
const json= '{"x": 10, "y": 20}';
//const coordinates: = JSON.parse(json); vaka vrakja any
//JSON.parse returns ANY type so we need to annotate it  
const coordinates: {x: number; y: number}= JSON.parse(json);//vaka e annotirano i kje vrati objekt so x i y
 console.log(coordinates); //{x: 10, y: 20}  vaka kje go ispecati objektot
 //ako e type any kje prifati i coordinats.hagyhygsjag, zatoa e loso i treba da se anotira
 //type= any,number, string, boolean, void, null, undefined, object, array, class, function


 //2) When we declare a variable on one line and initialize it later
let words= ['red', 'green', 'blue'];
let foundWord: boolean; //vaka e annotirano i kje vrati boolean

for (let i=0; i<words.length; i++){
    if (words[i] === 'green'){
        foundWord= true;
    }  
}     

//3) Variable whose type cannot be inferred correctly
let numbers=[-10, -1, 12]
let numberAboveZero: boolean | number=false; //vaka e annotirano i kje vrati boolean ili number

for(let i=0; i<numbers.length; i++){
    if (numbers[i]>0){
        numberAboveZero=numbers[i]; //vaka kje vrati number
    }   
}
