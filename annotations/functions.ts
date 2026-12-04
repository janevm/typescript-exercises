const add=(a: number, b: number):number => {//kje vrati number i e anotirano, no moze i type inference za return
    return a+b;
};
//no type inference on the arguments, so we need to annotate them as well 

const substrac = (a: number, b: number): number => {
    return a-b;
};
const logger= (message: string): void => {
    console.log(message);
}; //void e return type, no need to return anything 

const throwError= (message: string): never => {
    throw new Error(message);
}   //never e return type, no need to return anything, never kje se izvrsi i kje baci error  

const throwError2= (message: string): void => {  
    if (!message){
        throw new Error(message);
    }       
} ;  //string e return type, no need to return anything, never kje se izvrsi i kje baci error     

const forecast= {
    date: new Date(),
    weather: 'sunny'
};

const logWeather= (forecast: {date: Date; weather: string}): void => {
    console.log(forecast.date);
    console.log(forecast.weather);
};

logWeather(forecast); //vaka kje go ispecati datumot i vremeto  

