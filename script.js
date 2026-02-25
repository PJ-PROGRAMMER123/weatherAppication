const apiKey = "ca0a18236d8a7bd567a7b50cb35517f8";

  async function fetchWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) return alert("Please enter a city name.");

    try {
      const res1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
      const data1 = await res1.json();
      if (data1.cod !== 200) throw new Error(data1.message);

      document.getElementById("city-name").textContent = data1.name;
      document.getElementById("temp").textContent = Math.round(data1.main.temp);
      document.getElementById("humidity").textContent = data1.main.humidity;
      document.getElementById("description").textContent = data1.weather[0].description;
      document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data1.weather[0].icon}@2x.png`;
      document.getElementById("current").style.display = "block";

      const res2 = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
      const data2 = await res2.json();
      const daily = data2.list.filter(f => f.dt_txt.endsWith("12:00:00")).slice(0,5);

      const fc = document.getElementById("forecast");
      fc.innerHTML = "";
      daily.forEach(item => {
        const date = new Date(item.dt_txt).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' });
        const icon = item.weather[0].icon;
        const temp = Math.round(item.main.temp);
        const hum = item.main.humidity;
        fc.innerHTML += `
          <div class="forecast-day">
            <p>${date}</p>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${item.weather[0].description}">
            <p>${temp}°</p>
            <p>${hum}%</p>
          </div>
        `;
      });
      fc.style.display = "flex";
    } catch (err) {
      alert("Error: " + err.message);
      console.error(err);
    }
  }