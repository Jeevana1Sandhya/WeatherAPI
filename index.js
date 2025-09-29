const api = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={016a938dfb55d7c20f8c495b9f5d5570}'

const inputValue = document.querySelector('#input');

const windspeed = document.querySelector('.windspeed');
const desc = document.querySelector('.desc')
const temp = document.querySelector('.temp');

function input_city(e){
    e.preventDefault();
    const word = document.querySelector('#inputValue').value;
    console.log(word);
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${word}&appid=016a938dfb55d7c20f8c495b9f5d5570`)
    .then((res)=>{
        return res.json();
    })
    .then((data)=>{
        console.log(data);
        var descp = data.weather[0].description;
        var tempe = data.main.temp
        var windspd = data.wind.speed;
        
        windspeed.innerHTML = "Windspeed: " + windspd;
        desc.innerHTML ="Description: " + descp;
        temp.innerHTML ="Temperature: " + Math.floor((tempe-273.15)) + "&#8451;";
    });
}

inputValue.addEventListener('submit', input_city)