function calculateBMI(){

    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    let result = document.getElementById("result");

    if(weight === "" || height === "" || isNaN(weight) || isNaN(height)){
        result.innerHTML = "Enter valid values";
        result.style.color = "red";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    let status = "";

    if(bmi < 18.5){
        status = "Underweight";
    }
    else if(bmi < 25){
        status = "Normal";
    }
    else if(bmi < 30){
        status = "Overweight";
    }
    else{
        status = "Obese";
    }

    result.classList.remove("show");

    setTimeout(() => {
        result.innerHTML =
        `BMI: ${bmi.toFixed(2)} <br> ${status}`;

        result.style.color = "#008cff";
        result.classList.add("show");
    },100);
}