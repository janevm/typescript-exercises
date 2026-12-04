//Classes are bluesprints for creating objects with properties and methods. 
// They allow us to define the structure and behavior of objects in a more organized way.

class Vehicle{
    /*color: string='red';*/ //property with default value
   /* color: string; //property with type annotation
    constructor(color: string){
        this.color=color;
    }   //constructor is a special method that is called when an object is created from a class. It is used to initialize the properties of the object.
*/
//shotrcut for constructor and property declaration
    constructor(public color: string){ //public is a access modifier that allows the property to be accessed from outside the class
    }   
    drive():void{
        console.log('chugga chugga');
    }
    protected honk():void{
        console.log('beep beep');
    }
}   
const vehicle=new Vehicle('orange');
vehicle.drive(); //vaka kje go ispecati chugga chugga
console.log(vehicle.color); //vaka kje go ispecati red

class Carr extends Vehicle{
    constructor(public wheels: number, color: string)
    {
        super(color); //super is a keyword that is used to call the constructor of the parent class. It is used to initialize the properties of the parent class.
   /*private drive():void{
        console.log('vroom vroom');
    }   */
}//Car inherits from Vehicle
const car=new Carr(4,'blue');
//car.drive();

