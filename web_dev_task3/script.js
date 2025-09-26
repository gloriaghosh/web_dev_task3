function checkAnswer(button, status) {
  if (status === "correct") {
    button.style.background = "green";
    document.getElementById("quiz-result").textContent = "🎉 Correct!";
  } else {
    button.style.background = "red";
    document.getElementById("quiz-result").textContent = "❌ Try again!";
  }
}


async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const apiKey = "https://wttr.in/" + city + "?format=%C+%t"; 
  try {
    const response = await fetch(apiKey);
    const data = await response.text();
    document.getElementById("weatherResult").textContent = "🌍 " + city + ": " + data;
  } catch (error) {
    document.getElementById("weatherResult").textContent = "⚠️ Could not fetch weather data.";
  }
}
