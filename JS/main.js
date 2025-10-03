let search = document.querySelector(".search");
let find   = document.querySelector(".find")
let wrong = document.querySelector(".wrong")
let row = document.querySelector(".state .row");
async function getWeather(city) {
  var weatherResponse = await fetch(
    `http://api.weatherapi.com/v1/forecast.json?key=837d152aff1941e89db102123250506&q=${city}&days=3`
  );
   if (!weatherResponse.ok) {
     wrong.innerHTML = "Something is wrong! Please try again";
     row.innerHTML=""
     return;
   }
  var data = await weatherResponse.json();
  let day = [];
  for (let i = 0; i < 3; i++) {
    let history = new Date(data.forecast.forecastday[i].date); 
    day.push(history.toLocaleDateString("en-us",{
      weekday : "long",
      day :"numeric",
      month:"long",
      year:"numeric"
    }))
  }
  console.log(data);
  function display() {
    wrong.innerHTML = "";
    let weatherHTML = ``;
      for(let i=0;i<3;i++){
       weatherHTML += `
      <div class="col-md-3 px-1 text-center">
        <div class="card text-white">
          <div class="card-body">
            <h6 class="card-title">${day[i]}</h6>
            <h3 class="card-title pt-2">${data.location.name}, ${data.location.country}</h3>
            <h1 class="card-text pt-3">
              ${data.forecast.forecastday[i].day.avgtemp_c} <sup>o</sup>C
              </h1>
              <img src="https:${data.forecast.forecastday[i].day.condition.icon}" width="100"/>
            <p>${data.forecast.forecastday[i].day.condition.text}</p>
            <p class="card-text mt-4">
             <i class="fa-solid fa-wind"></i>  ${data.forecast.forecastday[i].day.maxwind_kph} km/h
            </p>
            <p class="card-text mt-4">
             <i class="fa-solid fa-droplet"></i>  ${data.forecast.forecastday[i].day.avghumidity} %
            </p>
          </div>
        </div>
      </div>`;
      }
    row.innerHTML = weatherHTML;
  }
  display();
}

find.addEventListener("click",function(){
    getWeather(search.value);
})
