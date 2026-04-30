function generatePlan() {
  const name = document.getElementById("name").value;
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const goal = document.getElementById("goal").value;

  let plan = "";

  if (goal === "weightLoss") {
    plan = "Cardio + Low-carb diet";
  } else if (goal === "muscleGain") {
    plan = "Strength training + High-protein diet";
  } else if (goal === "fitness") {
    plan = "Mixed workout + Balanced diet";
  } else {
    plan = "Please select a goal";
  }

  document.getElementById("result").innerHTML =
    `Hello ${name}!<br>Your Plan:<br>${plan}`;
}