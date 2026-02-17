const storageKey = "foodWritingBlogArticles";

const defaultArticles = [
  {
    title: "Picture Analysis",
    date: "From Food Writing.pdf",
    tags: ["analysis", "visual writing"],
    images: [],
    body: [
      "Paste your full Picture Analysis text here.",
      "You can also add image URLs in the editor below.",
    ],
  },
  {
    title: "Food Bio",
    date: "From Food Writing.pdf",
    tags: ["bio", "personal writing"],
    images: [],
    body: ["Paste your full Food Bio text here."],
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

const editTitle = document.querySelector("#edit-title");
const editDate = document.querySelector("#edit-date");
const editTags = document.querySelector("#edit-tags");
const editBody = document.querySelector("#edit-body");
const editImages = document.querySelector("#edit-images");
const saveButton = document.querySelector("#save-article");
const newButton = document.querySelector("#new-article");
const resetButton = document.querySelector("#reset-articles");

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

function saveArticles() {
  localStorage.setItem(storageKey, JSON.stringify(articles));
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
    clearEditor();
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
    clearEditor();
    return;
  }

  const imageHtml = (article.images || [])
    .filter(Boolean)
    .map((src) => `<img class="post-image" src="${src}" alt="${article.title}" />`)
    .join("");

  activeRoot.innerHTML = `
    <h2>${article.title}</h2>
    <div class="meta">${article.date || "No date"} • ${(article.tags || []).join(", ")}</div>
    ${imageHtml}
    ${(article.body || []).map((p) => `<p>${p}</p>`).join("")}
  `;

  editTitle.value = article.title || "";
  editDate.value = article.date || "";
  editTags.value = (article.tags || []).join(", ");
  editBody.value = (article.body || []).join("\n");
  editImages.value = (article.images || []).join("\n");
}

function clearEditor() {
  editTitle.value = "";
  editDate.value = "";
  editTags.value = "";
  editBody.value = "";
  editImages.value = "";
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

function saveCurrentArticle() {
  const current = articles.find((a) => a.title === activeTitle);
  if (!current) return;

  const nextTitle = editTitle.value.trim() || current.title;
  current.title = nextTitle;
  current.date = editDate.value.trim();
  current.tags = editTags.value
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  current.body = editBody.value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  current.images = editImages.value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  activeTitle = nextTitle;
  saveArticles();
  render();
}

function createNewArticle() {
  const base = "New Article";
  let i = 1;
  let title = `${base} ${i}`;
  while (articles.find((a) => a.title === title)) {
    i += 1;
    title = `${base} ${i}`;
  }
  articles.push({
    title,
    date: "",
    tags: ["draft"],
    images: [],
    body: ["Write your article here."],
  });
  activeTitle = title;
  saveArticles();
  render();
}

function resetAll() {
  articles = structuredClone(defaultArticles);
  activeTitle = articles[0].title;
  activeTag = "all";
  saveArticles();
  render();
}

function render() {
  renderTags();
  renderTabs();
  renderActiveArticle();
}

searchInput.addEventListener("input", render);
saveButton.addEventListener("click", saveCurrentArticle);
newButton.addEventListener("click", createNewArticle);
resetButton.addEventListener("click", resetAll);

render();
