const projects = [
  {
    repo: "AntibacterialAI",
    title: "Antibacterial Molecule Discovery",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "A deep-learning generative model trained to propose novel molecules with potential antibacterial activity.",
    image: "photo-1532187863486-abf9dbad1b69",
    alt: "Scientific glassware in a laboratory"
  },
  {
    repo: "data_visualization_forestfires",
    title: "Explaining Forest Fire Predictions",
    category: "data",
    categoryLabel: "Data & discovery",
    language: "Jupyter Notebook",
    description: "Uses SHAP explanations to reveal how a machine-learning model predicts the burned area of forest fires.",
    image: "photo-1448375240586-882707db888b",
    alt: "Sunlight falling through a forest"
  },
  {
    repo: "nextflight-route-recommender",
    title: "NextFlight Route Recommender",
    category: "data",
    categoryLabel: "Data & discovery",
    language: "Jupyter Notebook",
    description: "Recommends flight routes by combining weighted matrix factorization with semantic similarity.",
    image: "photo-1436491865332-7a61a109cc05",
    alt: "Airplane wing above the clouds"
  },
  {
    repo: "DetectorImageAI",
    title: "Uncertainty-Aware Image Detection",
    category: "ai",
    categoryLabel: "AI & research",
    language: "HTML",
    description: "Compares Bayesian convolutional network approaches for distinguishing real and fake images, with a focus on prediction uncertainty.",
    image: "photo-1516035069371-29a1b244cc32",
    alt: "Camera capturing an image"
  },
  {
    repo: "parkinson-MPC",
    title: "Model Predictive Control for Parkinson’s",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Python",
    description: "Explores model predictive control (MPC) in a Parkinson’s-related project.",
    image: "photo-1576091160399-112ba8d25d1d",
    alt: "Healthcare professional working with medical data"
  },
  {
    repo: "safe-and-verfied-AI-project",
    title: "Safe & Verified AI",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "A research project focused on methods and ideas for making AI systems safer and verifiable.",
    image: "photo-1550751827-4bd374c3f58b",
    alt: "Digital network visualization"
  },
  {
    repo: "hpc25arahi",
    title: "Parallel Heat Equation Solver",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "C",
    description: "Solves the 2D heat equation with a 5-point stencil using a hybrid MPI and OpenMP implementation.",
    image: "photo-1518770660439-4636190af475",
    alt: "Close-up of a circuit board"
  },
  {
    repo: "insulineRL",
    title: "Reinforcement Learning for Insulin Delivery",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Jupyter Notebook",
    description: "Uses reinforcement learning to explore automated insulin dosing in a type 1 diabetes simulation.",
    image: "photo-1576091160550-2173dba999ef",
    alt: "Medical research and healthcare"
  },
  {
    repo: "Co-evolution-Robot-combat",
    title: "Evolving Strategies for Robot Combat",
    category: "ai",
    categoryLabel: "AI & research",
    language: "Python",
    description: "Applies genetic algorithms and genetic programming to optimization and robot-combat simulations.",
    image: "photo-1485827404703-89b55fcc595e",
    alt: "Small robot with a digital display"
  },
  {
    repo: "Cloud-Computing-Arahi",
    title: "Cloud Computing Experiments",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Not specified",
    description: "A cloud-computing project exploring concepts and implementation. Visit the repository for the technical details.",
    image: "photo-1451187580459-43490279c0fa",
    alt: "Earth at night with connected lights"
  },
  {
    repo: "Graficos-2D",
    title: "2D Graphics, Fractals & L-Systems",
    category: "creative",
    categoryLabel: "Creative computing",
    language: "Python",
    description: "A collection of 2D graphics experiments with geometric transformations, fractals, and L-systems.",
    image: "photo-1500530855697-b586d89ba3ee",
    alt: "Colorful mountain landscape"
  },
  {
    repo: "SchedulerYBloques",
    title: "Scheduler & Blocks",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "C",
    description: "A C project exploring scheduling and block-based programming.",
    image: "photo-1516321318423-f06f85e504b3",
    alt: "People collaborating around a computer"
  },
  {
    repo: "ProgramacionParalela",
    title: "Parallel Programming in Java",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Java",
    description: "Java coursework and experiments exploring parallel programming.",
    image: "photo-1555949963-ff9fe0c870eb",
    alt: "Code displayed on a computer screen"
  },
  {
    repo: "EsquiadorARM",
    title: "Esquiador: An ARM Skiing Project",
    category: "creative",
    categoryLabel: "Creative computing",
    language: "Not specified",
    description: "A skiing-themed project associated with ARM computing. See the repository for implementation details.",
    image: "photo-1517299321609-52687d1bc55a",
    alt: "Snowy mountain ski slopes"
  },
  {
    repo: "DA2324",
    title: "Algorithm Design — 2023–24",
    category: "systems",
    categoryLabel: "Systems & tools",
    language: "Racket",
    description: "Coursework for the 2023–24 Algorithm Design course, maintained here as a fork.",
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
          <h3 class="project-title">${project.title}</h3>
          <a class="project-link" href="https://github.com/afm719/${encodeURIComponent(project.repo)}" target="_blank" rel="noreferrer" aria-label="Open ${project.title} on GitHub">↗</a>
        </div>
        <p class="project-description">${project.description}</p>
        <div class="project-meta"><span class="language-dot"></span>${project.language}${project.repo === "DA2324" ? '<span class="fork-tag">Fork</span>' : ""}</div>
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
