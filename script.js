document.getElementById("dietForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const age = parseInt(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const activity = parseFloat(document.getElementById("activity").value);
  const goal = document.getElementById("goal").value;

  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const tdee = bmr * activity;
  let goalCalories;

  if (goal === "gain") goalCalories = tdee + 300;
  else if (goal === "lose") goalCalories = tdee - 300;
  else goalCalories = tdee;

  const protein = (goalCalories * 0.3 / 4).toFixed(1);
  const carbs = (goalCalories * 0.5 / 4).toFixed(1);
  const fats = (goalCalories * 0.2 / 9).toFixed(1);

  // 🥗 Sample meal plans for each goal
  const mealPlans = {
    maintain: [
      ["Oats with banana & peanut butter", "Grilled chicken + rice + veggies", "Eggs + brown bread + avocado"],
      ["Greek yogurt + fruit", "Lentil curry + quinoa", "Fish + sweet potato + salad"],
      ["Scrambled eggs + toast", "Paneer + rice + mixed veggies", "Chicken wrap + yogurt"],
      ["Smoothie (banana + milk + oats)", "Egg curry + rice + salad", "Chickpea bowl + veggies"],
      ["Overnight oats + apple", "Turkey sandwich + soup", "Fish + broccoli + rice"],
      ["Protein pancakes", "Veg curry + rice", "Tuna salad + boiled eggs"],
      ["Boiled eggs + toast", "Chicken + quinoa bowl", "Veg stir fry + tofu"]
    ],
    gain: [
      ["Oats + milk + banana", "Chicken + rice + olive oil", "Paneer + roti + milk"],
      ["Peanut butter toast", "Fish + potatoes + veggies", "Egg curry + rice + ghee"],
      ["Smoothie (milk + oats + peanut butter)", "Lentil curry + rice + curd", "Chicken wrap + banana"],
      ["Eggs + toast + avocado", "Paneer + rice + olive oil", "Fish + noodles + salad"],
      ["Protein shake + oats", "Turkey sandwich + juice", "Beef + potatoes + veggies"],
      ["Idli + peanut chutney", "Chicken biryani (moderate oil)", "Tuna + rice + olive oil"],
      ["Paratha + yogurt", "Dal + rice + salad", "Egg fried rice + milk"]
    ],
    lose: [
      ["Oats + berries", "Grilled chicken + veggies", "Salad + boiled eggs"],
      ["Smoothie (no sugar)", "Fish + quinoa + broccoli", "Lentil soup + toast"],
      ["Boiled eggs + toast", "Paneer + veggies", "Tuna salad"],
      ["Greek yogurt + apple", "Chicken + rice (small portion)", "Veg soup + toast"],
      ["Egg whites + oats", "Lentil curry + veggies", "Fish + salad"],
      ["Smoothie bowl", "Turkey salad", "Tofu + mixed veggies"],
      ["Omelette + spinach", "Chickpeas + brown rice", "Soup + toast"]
    ]
  };

  const selectedMeals = mealPlans[goal];

  // 🧾 Generate HTML for weekly plan
  let weeklyPlanHTML = `<h3>🥗 Weekly Meal Plan</h3><table><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th></tr>`;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  for (let i = 0; i < 7; i++) {
    weeklyPlanHTML += `<tr>
      <td><b>${days[i]}</b></td>
      <td>${selectedMeals[i][0]}</td>
      <td>${selectedMeals[i][1]}</td>
      <td>${selectedMeals[i][2]}</td>
    </tr>`;
  }

  weeklyPlanHTML += `</table>`;

  // Display result
  const resultDiv = document.getElementById("result");
  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    <h3>🎯 Your Personalized Results</h3>
    <p><b>BMR:</b> ${bmr.toFixed(0)} kcal/day</p>
    <p><b>TDEE:</b> ${tdee.toFixed(0)} kcal/day</p>
    <p><b>Goal Calories:</b> ${goalCalories.toFixed(0)} kcal/day</p>
    <p><b>Protein:</b> ${protein} g | <b>Carbs:</b> ${carbs} g | <b>Fats:</b> ${fats} g</p>
    ${weeklyPlanHTML}
  `;
});
