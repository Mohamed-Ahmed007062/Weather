let SearchInput = document.getElementById("search");

SearchInput.addEventListener("input" , function(){
  Getweather(SearchInput.value)
})

Getweather("Cairo")
let locationData;
let CurrentData;
let forecastData;
async function Getweather(city){
  let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=97ee13a4c64f471ba3b02938253010&q=${city}&days=3&aqi=no&alerts=no`)

  if (response.ok) {
    let data = await response.json()
    locationData= data.location;
   CurrentData = data.current;
   forecastData = data.forecast.forecastday;
    console.log(locationData);
    console.log(CurrentData);
    console.log(forecastData);
    
    
    
    DisplayData()
  }
}

function DisplayData(){

  let cartona = ""
  const todayDate = new Date(locationData.localtime);
  const todayName = todayDate.toLocaleDateString("en-US", { weekday: "long" });
  const todayMonth = todayDate.toLocaleString("en-US", { month: "long" });
  cartona += `
     <div class="col-lg-4">
              <div class="forecast-today-number">
              <div class="forecast-header d-flex justify-content-between p-2" id="Today">
                <div class="day">${todayName}</div>
                <div class="data">${todayDate.getDate()} ${todayMonth}</div>
              </div>
              <div class="forecast-content bg-success p-3" id="current">
                <div class="location mx-3">${locationData.name}</div>
                <div class="degree px-4 d-sm-flex d-lg-flex flex-lg-column">
                  <div class="num pe-sm-3 pe-lg-2">${CurrentData.temp_c}<sup>o</sup>C</div>
                  <img src="https:${CurrentData.condition.icon}" alt="" width="90">
                </div>
                <div class="custom px-3">${CurrentData.condition.text}</div>
                <div class="custom-content px-3 text-light px-lg-1 py-xl-4">
               <span><img src="images/icon-umberella@2x.png" alt="">20%</span>
               <span><img src="images/icon-wind@2x.png" alt="">18km/h</span>
               <span><img src="images/icon-compass@2x.png" alt="">East</span>
               </div>
              </div>

    </div>
            </div>
         `;

           for (let i = 1; i < forecastData.length; i++) {
    const nextDate = new Date(forecastData[i].date);
    const nextDayName = nextDate.toLocaleDateString("en-US", { weekday: "long" });

    cartona += `
      <div class="col-lg-4">
        <div class="forecast-degree ${i === 2 ? "days" : ""} rounded-4">
          <div class="forecast-header d-flex justify-content-center p-2">
            <div class="day">${nextDayName}</div>
          </div>
          <div class="forecast-content-days p-5 text-center">
            <div class="forecast-icon d-flex justify-content-center">
              <img src="https:${forecastData[i].day.condition.icon}" alt="" width="48">
            </div>
            <div class="degree py-3">${forecastData[i].day.maxtemp_c}<sup>o</sup>C</div>
            <small>${forecastData[i].day.mintemp_c}<sup>o</sup></small>
            <div class="custom py-xl-5">${forecastData[i].day.condition.text}</div>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("rowdata").innerHTML = cartona;
}