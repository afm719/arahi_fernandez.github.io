const projects = [
  {
    name: "AntibacterialAI",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "A deep-learning project that generates candidate molecules with potential antibacterial activity.",
    image: "photo-1532187863486-abf9dbad1b69",
    alt: "Scientific glassware in a laboratory"
  },
  {
    name: "data_visualization_forestfires",
    category: "data",
    categoryLabel: "Data & discovery",
    language: "Jupyter Notebook",
    description: "Uses SHAP explainability to interpret a machine-learning model predicting burned forest area.",
    image: "photo-1448375240586-882707db888b",
    alt: "Sunlight falling through a forest"
  },
  {
    name: "nextflight-route-recommender",
    category: "data",
    categoryLabel: "Data & discovery",
    language: "Jupyter Notebook",
    description: "A flight-route recommendation system combining weighted matrix factorization and semantic similarity.",
    image: "photo-1436491865332-7a61a109cc05",
    alt: "Airplane wing above the clouds"
  },
  {
    name: "DetectorImageAI",
    category: "ai",
    categoryLabel: "AI & research",
    language: "HTML",
    description: "Explores Bayesian convolutional networks and uncertainty estimation for real-versus-fake image detection.",
    image: "photo-1516035069371-29a1b244cc32",
    alt: "Camera capturing an image"
  },
  {
    name: "parkinson-MPC",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Python",
    description: "A project exploring model predictive control (MPC) in the context of Parkinson’s.",
    image: "photo-1576091160399-112ba8d25d1d",
    alt: "Healthcare professional working with medical data"
  },
  {
    name: "safe-and-verfied-AI-project",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "A project centered on safe and verified artificial intelligence.",
    image: "photo-1550751827-4bd374c3f58b",
    alt: "Digital network visualization"
  },
  {
    name: "hpc25arahi",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "C",
    description: "A hybrid MPI and OpenMP implementation of the 2D heat equation using a 5-point stencil.",
    image: "photo-1518770660439-4636190af475",
    alt: "Close-up of a circuit board"
  },
  {
    name: "insulineRL",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "Applies reinforcement learning to simulated insulin delivery for managing type 1 diabetes.",
    image: "photo-1576091160550-2173dba999ef",
    alt: "Medical research and healthcare"
  },
  {
    name: "Co-evolution-Robot-combat",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Python",
    description: "Genetic algorithms and genetic programming applied to optimization and robot simulation.",
    image: "photo-1485827404703-89b55fcc595e",
    alt: "Small robot with a digital display"
  },
  {
    name: "Cloud-Computing-Arahi",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Not specified",
    description: "A cloud-computing project; visit the repository for its implementation and project details.",
    image: "photo-1451187580459-43490279c0fa",
    alt: "Earth at night with connected lights"
  },
  {
    name: "Graficos-2D",
    category: "creative",
    categoryLabel: "Creative computing",
    language: "Python",
    description: "2D graphics experiments exploring transformations, fractals, and L-systems.",
    image: "photo-1500530855697-b586d89ba3ee",
    alt: "Colorful mountain landscape"
  },
  {
    name: "SchedulerYBloques",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "C",
    description: "A C project focused on scheduling and block-based computing.",
    image: "photo-1516321318423-f06f85e504b3",
    alt: "People collaborating around a computer"
  },
  {
    name: "ProgramacionParalela",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Java",
    description: "A collection of parallel-programming work and exercises written in Java.",
    image: "photo-1555949963-ff9fe0c870eb",
    alt: "Code displayed on a computer screen"
  },
  {
    name: "EsquiadorARM",
    category: "creative",
    categoryLabel: "Creative computing",
    language: "Not specified",
    description: "An ARM project named Esquiador; see the repository for implementation details.",
    image: "photo-1517299321609-52687d1bc55a",
    alt: "Snowy mountain ski slopes"
  },
  {
    name: "DA2324",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Racket",
    description: "A 2023–24 Algorithms Design course repository, maintained as a fork.",
    image: "photo-1509228468518-180dd4864904",
    alt: "Notebook and pencil on a desk"
  }
];

const projectGrid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll(".filter-button");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.category === filter);
  projectGrid.innerHTML = visibleProjects.map(project => `
    <article class="project-card">
      <div class="project-image">
        <img src="https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=800&q=80" alt="${project.alt}" loading="lazy">
        <span class="project-category">${project.categoryLabel}</span>
      </div>
      <div class="project-info">
        <div class="project-title-row">
          <h3 class="project-title">${project.name}</h3>
          <a class="project-link" href="https://github.com/afm719/${encodeURIComponent(project.name)}" target="_blank" rel="noreferrer" aria-label="Open ${project.name} on GitHub">↗</a>
        </div>
        <p class="project-description">${project.description}</p>
        <div class="project-meta"><span class="language-dot"></span>${project.language}${project.name === "DA2324" ? '<span class="fork-tag">Fork</span>' : ""}</div>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(filterButton => {
      const selected = filterButton === button;
      filterButton.classList.toggle("active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(button.dataset.filter);
  });
});

renderProjects();
