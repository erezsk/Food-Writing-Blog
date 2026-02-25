const storageKey = "foodWritingBlogArticles";

const defaultArticles = [
  {
    title: "Picture Analysis",
    date: "From Food Writing.pdf",
    tags: ["analysis", "visual writing"],
    images: ["https://www.thegunnysack.com/wp-content/uploads/2024/03/Pomegranate-Fruit-Salsa-With-Cinnamon-Chips-Recipe-SQ-500x500.jpg"],
    body: ["In this picture, we see what appears to be a fruit salad. The container holding the salad is half of a hollowed-out pomegranate. Around the fruit bowl are scattered pomegranate seeds, which I can only imagine are placed there for the picture. If not, that would mean that the person who made this salad was incredibly messy and was likely too lazy to clean up before taking the photo. Although the picture is focused on the fruit salad, in the blurred background, we can see the corner of another salad, as well as a compostable container, similar to one that you would see carrying fruits at a farmers' market. This container has what looks like thin toasted pieces of bread, almost like pita chips, but it’s hard to tell any more than that. Lastly, to the right of the pomegranate fruit salad, I noticed a teaspoon, probably for the purpose of using to eat the pomegranate."],
  },
  {
    title: "Food Bio",
    date: "From Food Writing.pdf",
    tags: ["bio", "personal writing"],
    images: ["https://media.licdn.com/dms/image/v2/D4D03AQFNTn3jVZ_2Tw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1697079582766?e=1773878400&v=beta&t=AZpihBmraXu7OztDK1jAQBMCk3e3Jr0eOaV8I1OflzI"],
    body: [`Erez Shetreat-Klein was an emerging culinary professional whose work was shaped by formal culinary education and hands-on experience in professional kitchens. Based in the Bronx, New York, he grew up with access to an extensive range of cuisines, developing an early familiarity with diverse culinary traditions through the city’s food culture rather than a single regional style. This exposure informed his curiosity-driven approach to food and his interest in understanding technique, culture, and intention behind what appears on the plate.
At Johnson & Wales University, Erez pursued culinary studies that emphasized technical proficiency, food safety, sustainability, and thoughtful menu development. His professional experience included work in high-volume and fine-dining environments, where he developed a disciplined, detail-oriented approach to cooking while remaining attentive to the guest experience. As a culinary professional who enjoyed writing, he approached food writing as an extension of kitchen practice, valuing respect for craft over trend-driven language.
Outside the kitchen, Erez enjoyed skiing, ice skating, and studying ecology, interests that reinforced his respect for seasonality, resource management, and systems thinking.`],
  },
  {
    title: "Food Memoir",
    date: "January 20, 2026",
    tags: ["memoir", "kitchen life"],
    images: [],
    body: ["Paste your full Food Memoir text here."],
  },
  {
    title: "Restaurant Review",
    date: "February 14, 2026",
    tags: ["review", "reporting"],
    images: [],
    body: ["Paste your full Restaurant Review text here."],
  },
  {
    title: "Profile Paper",
    date: "February 16, 2026",
    tags: ["profile", "interview"],
    images: [],
    body: ["Paste your full Profile Paper text here."],
  },
];

const articleRoot = document.querySelector("#article-list");
const activeRoot = document.querySelector("#active-article");
const tagRoot = document.querySelector("#tag-list");
const searchInput = document.querySelector("#search");

let activeTag = "all";
let activeTitle = defaultArticles[0].title;
let articles = loadArticles();

function loadArticles() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return structuredClone(defaultArticles);
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return structuredClone(defaultArticles);
    return parsed;
  } catch {
    return structuredClone(defaultArticles);
  }
}

function getTags() {
  return ["all", ...new Set(articles.flatMap((a) => a.tags || []))];
}

function matchArticle(article, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [article.title, (article.body || []).join(" "), (article.tags || []).join(" ")].some((value) =>
    String(value).toLowerCase().includes(q)
  );
}

function filteredArticles() {
  const query = searchInput.value;
  return articles.filter((article) => {
    const tagMatch = activeTag === "all" || (article.tags || []).includes(activeTag);
    return tagMatch && matchArticle(article, query);
  });
}

function renderTabs() {
  const list = filteredArticles();
  articleRoot.innerHTML = "";

  if (!list.length) {
    articleRoot.innerHTML = `<p class="empty">No articles match your search.</p>`;
    activeRoot.innerHTML = "";
    return;
  }

  if (!list.find((a) => a.title === activeTitle)) {
    activeTitle = list[0].title;
  }

  list.forEach((article) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `card tab-btn ${article.title === activeTitle ? "active" : ""}`;
    button.innerHTML = `
      <h3>${article.title}</h3>
      <div class="meta">${article.date || "No date"} • ${(article.tags || []).join(", ")}</div>
    `;
    button.addEventListener("click", () => {
      activeTitle = article.title;
      render();
    });
    articleRoot.appendChild(button);
  });
}

function renderActiveArticle() {
  const article = filteredArticles().find((a) => a.title === activeTitle);
  if (!article) {
    activeRoot.innerHTML = "";
    return;
  }

  const imageHtml = (article.images || [])
    .filter(Boolean)
    .map((src) => `<img class="post-image" src="${src}" alt="${article.title}" style=" height: 330px; width: auto; " />`)
    .join("");

  activeRoot.innerHTML = `
    <h2>${article.title}</h2>
    <div class="meta">${article.date || "No date"} • ${(article.tags || []).join(", ")}</div>
    ${imageHtml}
    ${(article.body || []).map((p) => `<p>${p}</p>`).join("")}
  `;
}

function renderTags() {
  tagRoot.innerHTML = "";
  getTags().forEach((tag) => {
    const button = document.createElement("button");
    button.className = `tag-btn ${activeTag === tag ? "active" : ""}`;
    button.textContent = tag;
    button.type = "button";
    button.addEventListener("click", () => {
      activeTag = tag;
      render();
    });
    tagRoot.appendChild(button);
  });
}

function render() {
  renderTags();
  renderTabs();
  renderActiveArticle();
}

searchInput.addEventListener("input", render);
render();
