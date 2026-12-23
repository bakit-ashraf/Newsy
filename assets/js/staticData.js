var sportsNEWS = [
  {
    title: "برشلونة إلى نهائي كأس العالم للأندية",
    description:
      "برشلونة إلى نهائي كأس العالم للأندية بعد الفوز على فريق الهلال السعودي 3-0",
    date: "2023-02-11",
    author: "محمد أحمد",
    img: "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
  },
  {
    title: "برشلونة إلى نهائي كأس العالم للأندية",
    description:
      "برشلونة إلى نهائي كأس العالم للأندية بعد الفوز على فريق الهلال السعودي 3-0",
    date: "2023-02-11",
    author: "محمد أحمد",
    img: "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
  },
  {
    title: "برشلونة إلى نهائي كأس العالم للأندية",
    description:
      "برشلونة إلى نهائي كأس العالم للأندية بعد الفوز على فريق الهلال السعودي 3-0",
    date: "2023-02-11",
    author: "محمد أحمد",
    img: "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
  },
];

var matches = [
  {
    HOME: "برشلونة",
    AWAY: "الهلال",
    HomeLOGO:
      "image/png;base64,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",
    AwayLOGO:
      "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
    HomeSCORE: "2",
    AwaySCORE: "1",

    status: "live",

    VENUE: "ملعب المدينة الرياضية",
  },
  {
    HOME: "برشلونة",
    AWAY: "الهلال",
    HomeLOGO:
      "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
    AwayLOGO:
      "https://assets.kooora.com/images/v3/getty-2299546538/crop/MM5DGOBUGA5DEMJWGA5G433XMU5DCMBVHE5DCMRW/GettyImages-2299546538.jpg?quality=60&auto=webp&format=pjpg&width=1080",
    HomeSCORE: "2",
    AwaySCORE: "1",

    status: "live",

    VENUE: "ملعب المدينة الرياضية",
  },
];

var currency = [
  {
    name: "USD",
    rate: 53.87
  },
  {
    name: "SAR",
    rate: 14.36
  },
  {
    name: "EUR",
    rate: 56.42
  },
  {
    name: "Gold",
    rate: 6695
  }
];
var weather = {
  city: "Cairo",
  temperature: 30,
  img: '../imgs/cloudy.svg',
  condition: "Sunny"
};
  

function renderComponents(category = "sports-news") {
  var container = document.getElementById(category);

  sportsNEWS.forEach((news) => {
    var article = `
        <article class="news-card card h-100 border-0">
          <a href="./assets/html/sport-contact.html">
            <img
              src="${news.img}"
              class="card-img-top"
              alt="${news.title}"
            />
          </a>
          <div class="card-body">
            <a href="./assets/html/sport-contact.html">
              <h3 class="card-title">${news.title}</h3>
            </a>
            <p class="card-text">${news.description}</p>
            <div class="card-meta">
              <span><i class="fa-regular fa-calendar me-1"></i>${news.date}</span>
              <span><i class="fa-regular fa-user me-1"></i>${news.author}</span>
            </div>
          </div>
        </article>
      `;

    var newsSec = document.createElement("section");
    newsSec.classList.add("col-lg-4", "col-md-6", "col-sm-12");
    newsSec.innerHTML = article;
    container.appendChild(newsSec);
  });
}
function renderMatches() {
  var container = document.getElementById("live-matchs");
  matches.forEach((match) => {
    var matchCard = `
      <div class="live-match-mini"
      class="d-flex justify-content-between align-items-center">
              <span>${match.HOME}</span>
              <img class="flag" src="images/egypt-flag.jpg" alt="Egypt" />
              <span class="score">${match.HomeSCORE}:${match.AwaySCORE}</span>
              <img
                class="flag"
                src="images/Saudi-Arabia-flag.jpg"
                alt="Saudi"
              />
              <span>${match.AWAY}</span>
            </div>
    `;
    container.innerHTML += matchCard;
  });
}
function renderCurrency() {
  var container = document.getElementById("currency");
  currency.forEach((curr) => {
    var currencyRow = `
      <div class="currency-row">
        <span class="code">${curr.name}</span>
        <span class="rate">${curr.rate}</span>
      </div>
    `;
    container.innerHTML += currencyRow;
  });
}
function getWeather() {
    var container = document.getElementById("weather");
    var weatherCard = `
      <div class="weather-card">
        <img src="${weather.img}" alt="${weather.condition}" />
        <span class="condition">${weather.condition}</span>
        <span class="temperature">${weather.temperature}°C</span>
        <span class="city">${weather.city}</span>
      </div>
    `;
    container.innerHTML += weatherCard;
  }     
