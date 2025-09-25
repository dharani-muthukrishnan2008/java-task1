let marks="85";
let mark=Number(marks);
switch(true){
    case(mark>=90 && mark<=100):
       grade='A';     
       break;
    case(mark>=75 && mark<=89):
       grade='B';
       break;
    case(mark>=50 && mark<=74):
       grade='c';
       break;
    case(mark<50):
       grade="Fail";
       break;
    default:
       grade="invalid mark";
}
console.log(grade);