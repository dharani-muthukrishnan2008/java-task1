let num="12";
let a=Number(num);
let oprator="%";
if(num%2==0){
    console.log("Even");
}
else{
    console.log("Odd");
}
let day=5;
switch(day){
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        message="It's a weekday";
        break;
    case 6:
    case 7:
        message="It's the weekend";
        break;
    default:
        message="Invalid day";
}
console.log(message);