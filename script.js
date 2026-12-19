// Edit this array to add or update the projects shown on the page.
const projects = [
  {
    title: "Regional Weather Forecasting",
    description: "An exploration of machine-learning approaches to regional weather prediction, with a focus on useful, high-resolution forecasts.",
    technologies: ["Python", "PyTorch", "Weather"],
    repoUrl: "https://github.com/yourusername/regional-weather-forecasting",
  },
  {
    title: "Forecasting on HPC",
    description: "A small research project into scaling model training and inference across high-performance computing resources.",
    technologies: ["Python", "HPC", "Slurm"],
    repoUrl: "https://github.com/yourusername/forecasting-on-hpc",
  },
  {
    title: "Atmospheric Data Explorer",
    description: "Tools for preparing and exploring atmospheric datasets, from reproducible preprocessing to clear visual summaries.",
    technologies: ["Python", "xarray", "Data"],
    repoUrl: "https://github.com/yourusername/atmospheric-data-explorer",
  },
  {
    title: "ML Forecasting Notes",
    description: "Experiments and notes on machine-learning methods for weather and climate, collected as an evolving learning journal.",
    technologies: ["Research", "Machine learning", "Climate"],
    repoUrl: "https://github.com/yourusername/ml-forecasting-notes",
  },
];

const projectGrid = document.querySelector("#project-grid");

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-card-top";

  const number = document.createElement("span");
  number.className = "project-card-number";
  number.textContent = `0${index + 1}`;

  const category = document.createElement("span");
  category.textContent = "PROJECT";
  top.append(number, category);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const bottom = document.createElement("div");
  bottom.className = "project-card-bottom";

  const tags = document.createElement("div");
  tags.className = "project-tags";
  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.append(tag);
  });

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = project.repoUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `View ${project.title} repository on GitHub`);
  link.append(document.createTextNode("View repo"));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);

  bottom.append(tags, link);
  card.append(top, title, description, bottom);
  projectGrid.append(card);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
