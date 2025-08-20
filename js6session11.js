let a = Number(prompt("Mời bạn nhập vào số a:"));
let b = Number(prompt("Mời bạn nhập vào số b"));
let Operator = prompt("Mời bạn nhập vào các phép tính(+,-,*,/)");
switch(Operator){
    case"+":
    result = a + b;
    break;
    case"-":
    result = a - b;
    break;
    case"/":
    result = b!==0? a / b :'không thể chia';
    break;
    case"*":
    result = a * b;
    break;
    default:
    result= "bài toán không hợp lệ";
 }

alert("kết quả của phép tính trên:"+result);