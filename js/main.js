// =====================
// Elements
// =====================

// Today Elements
var todayName = document.getElementById('today-date-day-name');
var todayNumber = document.getElementById('today-date-day-num');
var toDayMonth = document.getElementById('today-date-month');
var toDayLocation = document.getElementById('today-location');
var toDayTemp = document.getElementById('today-temp');
var toDayImg = document.getElementById('today-condition-img');
var toDayText = document.getElementById('today-condition-text');
var humidity = document.getElementById('humidity');
var wind = document.getElementById('wind');
var windDirection = document.getElementById('wind-direction');

// Next Days Elements
var nextDays = document.getElementsByClassName('next-day-name');
var nextConditionImg = document.getElementsByClassName('next-condition-img');
var nextMaxTemp = document.getElementsByClassName('next-max-temp');
var nextMinTemp = document.getElementsByClassName('next-min-temp');
var nextConditionText = document.getElementsByClassName('next-condition-text');

// Search Elements
var searchInput = document.getElementById('search');
var submitBtn = document.getElementById('submit');


// Fetch Weather Data

async function getWeatherData(city) {
    try {
        var response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=f41e4d5d0160495ba74133619250209&q=${city}&days=3`
        );

        var data = await response.json();
        return data;

    } catch (error) {
        console.error('Error:', error);
    }
}



// Display Today Data
function todayData(data) {

    var date = new Date(data.forecast.forecastday[0].date);

    todayName.innerHTML = date.toLocaleDateString('en-US', { weekday: 'long' });
    todayNumber.innerHTML = date.getDate();
    toDayMonth.innerHTML = date.toLocaleDateString('en-US', { month: 'long' });

    toDayLocation.innerHTML = data.location.name;
    toDayTemp.innerHTML = data.current.temp_c;
    toDayImg.setAttribute('src', 'https:' + data.current.condition.icon);
    toDayText.innerHTML = data.current.condition.text;

    humidity.innerHTML = data.current.humidity + '%';
    wind.innerHTML = data.current.wind_kph + ' km/h';
    windDirection.innerHTML = data.current.wind_dir;
}


// Display Next Days
function nextDaysData(data) {

    var forecastData = data.forecast.forecastday;

    for (var i = 0; i < 2; i++) {

        var nextDate = new Date(forecastData[i + 1].date);

        nextDays[i].innerHTML = nextDate.toLocaleDateString('en-US', {
            weekday: 'long'
        });

        nextConditionImg[i].setAttribute(
            'src',
            'https:' + forecastData[i + 1].day.condition.icon
        );

        nextMaxTemp[i].innerHTML = forecastData[i + 1].day.maxtemp_c;
        nextMinTemp[i].innerHTML = forecastData[i + 1].day.mintemp_c;

        nextConditionText[i].innerHTML =
            forecastData[i + 1].day.condition.text;
    }
}


// Start App
async function startApp(city = "cairo") {

    var weatherData = await getWeatherData(city);

    if (weatherData && !weatherData.error) {
        todayData(weatherData);
        nextDaysData(weatherData);
    } else {
        alert("City not found ❌");
    }
}


// Events

// Button Click
submitBtn.addEventListener('click', function () {
    var city = searchInput.value.trim();

    if (city !== "") {
        startApp(city);
    }
});

// Press Enter
searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        var city = searchInput.value.trim();
        if (city !== "") {
            startApp(city);
        }
    }
});


// Run First Time
startApp();



// post
async function addCity(data) {
  var weatherResponse = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=${data.name}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "json",
        "Authorization":"code"
      },
      body: {
        name: data.name,
        country: data.country
      }
    },
  );
}

addCity({ name: "cairo", country: "Egypt" });



//PATCH
async function updateCity(cityID, newName) {
  var weatherResponse = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=${cityID}`,
    {
      method: "PATCH",
      headers: {
         "Content-Type": "json",
        "Authorization":"code"

      },
      body:{
        name: newName,
      }
    },
  );
}
updateCity(42,"new cairo")

//DELETE

async function deleteCity(cityID) {
  var weatherResponse = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=${cityID}`,
    {
      method: "DELETE",
      headers: {
                "Authorization":"code"

      },
      },
  );
}
deleteCity(42)

