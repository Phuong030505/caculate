let caculate = (operator) => {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let result = 0;
    if (isNaN(num1) || isNaN(num2)) {
        result = "Vui lòng nhập đủ thông tin!";
    } else {
        switch (operator) {
            case "+": result = num1 + num2; break;
            case "-": result = num1 - num2; break;
            case "*": result = num1 * num2; break;
            case "/": if (num2 === 0) {
                result = "Không thể chia cho số 0";
            }
            else {
                result = num1 / num2;
            }
        }
    }
    document.getElementById("result").innerHTML = result;

}