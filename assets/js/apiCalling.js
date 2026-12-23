async function getWeather() {
  let apiKey = "b855ddb6a49f4603abd92155262212";
  let city = "cairo";
  let apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  const response = (await fetch(apiUrl)).json();
  const data = await response;
 

  const weatherContainer = document.getElementById("weather");
  const weatherHTML = `
  <div class="weather-card">
    <h3>${data.location.name}, ${data.location.country}</h3>
    <p>Temperature: ${data.current.temp_c}°C</p>
    <p>Condition: ${data.current.condition.text}</p>
    <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
  </div>
`;
  weatherContainer.innerHTML = weatherHTML;
}

async function getNews(category) {
  let apiKey = "fd820761fde645ccb84104f584e1ecf1"; //the key of the website 
  let apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=fd820761fde645ccb84104f584e1ecf1`; //the url of the website

  const response = await fetch(apiUrl);
  const data = await response.json();
  console.log("News Data:", data);

  const newsContainer = document.getElementById(category);
  newsContainer.classList.add("d-flex","flex--row", "g-4", "mt-3");
  const newsHTML = data.articles
    .map(
      (article) => `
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
  `,
    )
    ;
  newsContainer.innerHTML = newsHTML;
}
async function getCurrency() {
  async function matches() {
    let apiKey = "YOUR_NEWS_API_KEY";
    let apiUrl = `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${apiKey}`;

    const response = await fetch(apiUrl);
    const data = await response.json();
    console.log(data);

    const newsContainer = document.getElementById(category);
    const newsHTML = data.articles
      .map(
        (article) => `
    <article class="news-card card h-100 border-0">
      <a href="${article.url}">
        <img src="${article.urlToImage}" class="card-img-top" alt="${article.title}">
      </a>
      <div class="card-body">
        <h5 class="card-title">${article.title}</h5>
        <p class="card-text">${article.description}</p>
      </div>
    </article>
  `,
      )
      .join("");
    newsContainer.innerHTML = newsHTML;
  }
}
