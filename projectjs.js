const form = document.querySelector('form');

form.addEventListener('submit', function (cal) {
  cal.preventDefault();

  const height = document.querySelector('#height').value;
  const weight = document.querySelector('#weight').value;
  const results = document.querySelector('#results');

  if (height === '' || height <= 0) {
    results.innerHTML = "Enter valid height!";
  } 
  else if (weight === '' || weight <= 0) {
    results.innerHTML = "Enter valid weight!";
  } 
  else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);


    let guide = "";

    if (bmi < 18.6) {
      guide = "Under Weight😟";
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      guide = "Normal Range😁👍";
    } else {
      guide = "Overweight😰";
    }

    results.innerHTML = `Your BMI is 👉 : <b>${bmi}</b> <br> Category: <b>${guide}</b>`;
  }
});