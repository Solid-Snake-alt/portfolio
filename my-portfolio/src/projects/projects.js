import { createProjectCard } from "./projectCard.js";
import { projects } from "./projectData.js";

const projectsContainer = document.querySelector('.project-container');

projects.forEach(project => {
    const card = createProjectCard(project);
    projectsContainer.appendChild(card);
});