const githubUsername = "afm719";
const projectGrid = document.querySelector("#project-grid");
const projectStatus = document.querySelector("#project-status");

function formatRepositoryTitle(name) {
  const acronyms = new Set(["ai", "hpc", "mpi", "openmp", "xai", "rl", "mpc", "arm", "ml"]);

  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-zA-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => acronyms.has(word.toLowerCase())
      ? word.toUpperCase()
      : `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

function createProjectCard(repository, index) {
  const card = document.createElement("article");
  card.className = "project-card";

  const banner = document.createElement("div");
  banner.className = "project-banner project-banner-fallback";
  banner.style.setProperty("--banner-hue", String((index * 47 + 105) % 360));

  const image = document.createElement("img");
  image.alt = "";
  image.loading = "lazy";
  image.addEventListener("error", async () => {
    if (image.dataset.bannerSource === "social") {
      image.dataset.bannerSource = "readme";
      const readmeImage = await getRepositoryReadmeImage(repository);
      if (readmeImage) {
        image.src = readmeImage;
        return;
      }
    }

    banner.classList.add("project-banner-fallback");
    image.remove();
  });
  image.addEventListener("load", () => {
    banner.classList.remove("project-banner-fallback");
  }, { once: true });

  const bannerLabel = document.createElement("span");
  bannerLabel.className = "project-banner-label";
  bannerLabel.textContent = repository.language || "OPEN SOURCE";
  banner.append(image, bannerLabel);
  const imageVersion = Date.parse(repository.updated_at).toString(36);
  image.dataset.bannerSource = "social";
  image.src = `https://opengraph.githubassets.com/${imageVersion}/${encodeURIComponent(repository.owner.login)}/${encodeURIComponent(repository.name)}`;

  const content = document.createElement("div");
  content.className = "project-card-content";

  const top = document.createElement("div");
  top.className = "project-card-top";

  const number = document.createElement("span");
  number.className = "project-card-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const details = [];
  if (repository.fork) details.push("FORK");
  if (repository.archived) details.push("ARCHIVED");
  const category = document.createElement("span");
  category.textContent = details.join(" · ") || "GITHUB REPOSITORY";
  top.append(number, category);

  const title = document.createElement("h3");
  title.textContent = formatRepositoryTitle(repository.name);

  const description = document.createElement("p");
  description.textContent = repository.description?.trim().replace(/\s+/g, " ")
    || "An open-source project by @afm719. Visit the repository to explore the code.";

  const bottom = document.createElement("div");
  bottom.className = "project-card-bottom";

  const tags = document.createElement("div");
  tags.className = "project-tags";
  const technologies = [...new Set([repository.language, ...(repository.topics || [])].filter(Boolean))].slice(0, 4);
  technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.append(tag);
  });

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = repository.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `View ${formatRepositoryTitle(repository.name)} on GitHub`);
  link.append(document.createTextNode("View repository"));

  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);

  bottom.append(tags, link);
  content.append(top, title, description, bottom);
  card.append(banner, content);

  return { card, banner, image };
}

function extractReadmeImage(markdown, readmeUrl) {
  const markdownImages = [...markdown.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)]
    .map((match) => match[1].trim().replace(/^<|>$/g, "").split(/\s+/)[0]);
  const htmlImages = [...markdown.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)]
    .map((match) => match[1]);
  const ignoredHosts = /(?:shields\.io|github-readme-stats|badgen\.net|badge)/i;
  const allowedHosts = new Set(["github.com", "raw.githubusercontent.com", "user-images.githubusercontent.com"]);

  for (const source of [...markdownImages, ...htmlImages]) {
    try {
      const imageUrl = new URL(source.replace(/&amp;/g, "&"), readmeUrl);
      if (imageUrl.protocol !== "https:" || !allowedHosts.has(imageUrl.hostname) || ignoredHosts.test(imageUrl.hostname)) {
        continue;
      }
      if (/\.svg(?:$|\?)/i.test(imageUrl.pathname + imageUrl.search)) continue;
      return imageUrl.href;
    } catch {
      continue;
    }
  }

  return null;
}

async function getRepositoryReadmeImage(repository) {
  if (!repository.description?.trim()) return null;

  const branch = repository.default_branch.split("/").map(encodeURIComponent).join("/");
  const readmeUrl = `https://raw.githubusercontent.com/${encodeURIComponent(repository.owner.login)}/${encodeURIComponent(repository.name)}/${branch}/README.md`;

  try {
    const response = await fetch(readmeUrl);
    if (!response.ok) return null;

    return extractReadmeImage(await response.text(), readmeUrl);
  } catch {
    return null;
  }
}

async function fetchRepositories() {
  const repositories = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?type=owner&per_page=100&page=${page}&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!response.ok) {
      throw new Error(`GitHub returned status ${response.status}.`);
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) {
      throw new Error("GitHub returned an unexpected repository list.");
    }

    repositories.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return repositories;
}

async function renderRepositories() {
  projectStatus.textContent = "Loading public repositories from GitHub…";
  projectStatus.classList.remove("project-status-error");
  projectGrid.replaceChildren();

  try {
    const repositories = await fetchRepositories();
    repositories.forEach((repository, index) => {
      const { card } = createProjectCard(repository, index);
      projectGrid.append(card);
    });

    const count = repositories.length;
    projectStatus.textContent = `${count} public ${count === 1 ? "repository" : "repositories"} · sorted by recent activity`;
  } catch (error) {
    projectStatus.classList.add("project-status-error");
    projectStatus.textContent = `Couldn’t load repositories from GitHub. ${error.message} Check your connection and try again.`;

    const retry = document.createElement("button");
    retry.className = "project-retry";
    retry.type = "button";
    retry.textContent = "Retry";
    retry.addEventListener("click", renderRepositories, { once: true });
    projectStatus.append(" ", retry);
  }
}

renderRepositories();
document.querySelector("#current-year").textContent = new Date().getFullYear();
