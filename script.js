function calculate() {
  let weight = document.getElementById("weight").value;

  let height = document.getElementById("height").value;

  if (weight > 0 && height > 0) {

    let heightinMeters = height / 100;

    let bmi = weight / (heightinMeters * heightinMeters);
    bmi = bmi.toFixed(2)
     

    let category = "";
    if (bmi<18.5) {
        category = "Underweight";
        
    }

    else if(bmi >= 18.5 && bmi < 24.9){
        category = "Normal";
    }

    else if(bmi>= 25 && bmi < 29.9){
        category = "Overweight";
    }

    else{
        category = "Obesity"
    }

    document.querySelector(".result").innerHTML=(`your BMI is ${bmi} and category is ${category}`);

  }

  else{
    document.querySelector(".result").innerHTML = (`Please enter valid values`);
  }
}
