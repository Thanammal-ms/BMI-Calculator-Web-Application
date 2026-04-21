const heightInput = document.getElementById("height");
const idealInfo = document.getElementById("idealInfo");
const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");

// Show ideal weight while typing
heightInput.addEventListener("input", function () {
  const heightValue = heightInput.value;

  if (!heightValue || heightValue <= 0) {
    idealInfo.innerHTML = "Enter valid height";
    return;
  }

  const height = heightValue / 100;
  const min = 18.5 * height * height;
  const max = 24.9 * height * height;

  idealInfo.innerHTML = `Ideal Weight: ${min.toFixed(1)}kg - ${max.toFixed(1)}kg`;
});

// Calculate BMI
calcBtn.addEventListener("click", function () {
  const age = parseInt(document.getElementById("age").value);
  const heightValue = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);

  const result = document.getElementById("result");
  const bar = document.getElementById("bar");

  if (!age || !heightValue || !weight || age <= 0 || heightValue <= 0 || weight <= 0) {
    result.innerHTML = "⚠️ Enter valid positive values";
    return;
  }

  const height = heightValue / 100;
  const bmi = weight / (height * height);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 24.9) {
    category = "Normal";
    color = "green";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "orange";
  } else {
    category = "Obese";
    color = "red";
  }

  const minWeight = 18.5 * height * height;
  const maxWeight = 24.9 * height * height;

  let goal = "";
  if (weight < minWeight) {
    goal = `Gain ${(minWeight - weight).toFixed(1)} kg`;
  } else if (weight > maxWeight) {
    goal = `Lose ${(weight - maxWeight).toFixed(1)} kg`;
  } else {
    goal = "Perfect weight 🎉";
  }

  let suggestion = "";
  if (age < 18) {
    suggestion = "Consult a doctor.";
  } else if (age <= 40) {
    suggestion = "Exercise regularly.";
  } else {
    suggestion = "Focus on heart health.";
  }

  result.innerHTML = `
    <p><b>BMI:</b> <span style="color:${color}">${bmi.toFixed(1)}</span></p>
    <p><b>Category:</b> ${category}</p>
    <p><b>Ideal Weight:</b> ${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} kg</p>
    <p><b>Goal:</b> ${goal}</p>
    <p><b>Advice:</b> ${suggestion}</p>
  `;

  let width = Math.min(bmi * 3, 100);
  bar.style.width = width + "%";
  bar.style.background = color;
});

// Clear button
clearBtn.addEventListener("click", function () {
  document.getElementById("age").value = "";
  document.getElementById("height").value = "";
  document.getElementById("weight").value = "";

  idealInfo.innerHTML = "Enter height to see ideal weight";
  document.getElementById("result").innerHTML = "";

  const bar = document.getElementById("bar");
  bar.style.width = "0%";
});