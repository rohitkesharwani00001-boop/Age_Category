let age = Number(prompt("age"));

if(age <= 13){
    console.log("Child");
}
else{
    if(age >= 13 && age <= 19){
        console.log("Teenager");
    } 
    else{
        if(age >= 20 && age <= 59){
            console.log("Adult");
        }
        else{
            if(age >= 60){
                console.log("Senior Citizen");
            } 
        }
    }
}