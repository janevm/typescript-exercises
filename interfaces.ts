//interface so golema bukva, so toa kje se razlikuva od objektot oldCivic, no kje ima istite properties
interface Vehicle {
    name: string;
    year: Date;
    broken: boolean;
    summary(): string; //method that returns a string   
};

const oldCivic: Vehicle = {//->object
    name: "civic",
    year: new Date(),
    broken: true, 
    summary(): string { //method that returns a string  
        return `Name: ${this.name}, Year: ${this.year}, Broken: ${this.broken} `;
    }
};


//funkcija koja prima objekt so name, year i broken i ne vrakja nisto
const printVehicle=(vehicle:Vehicle /*replace {name: string; year: number; broken: boolean}*/): void => {
    /*console.log(`Name: ${vehicle.name}`);
    console.log(`Year: ${vehicle.year}`);
    console.log(`Broken: ${vehicle.broken}`);*/
    console.log(vehicle.summary()); //vaka kje go ispecati objektot so summary method   
};

printVehicle(oldCivic); //vaka kje go ispecati objektot 
