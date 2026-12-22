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

function renderComponents(category = "sports-news") {
  var container = document.getElementById(category);
  if (!container) return;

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


