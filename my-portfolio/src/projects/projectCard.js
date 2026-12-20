import "./project.css";

export function createProjectCard (project) {
    const card = document.createElement('div');
    card.classList.add('project-card');

    const display = document.createElement('div');
    display.classList.add('project-display');

    const thumbnail = document.createElement('img');
    thumbnail.classList.add('project-thumbnail');
    thumbnail.src = project.image;
    thumbnail.alt = `${project.name} image`;

    const iframe = document.createElement('iframe');
    iframe.classList.add('project-iframe');
    iframe.title = `${project.name} iframe`;
    iframe.loading = 'lazy';
    iframe.hidden = true;

    const info = document.createElement('div');
    info.classList.add('project-info');

    display.append(thumbnail);
    display.append(iframe);

    const description = document.createElement("div");
    description.classList.add("project-description");

    const heading = document.createElement("h2");
    heading.textContent = project.name;

    const paragraph = document.createElement("p");
    paragraph.textContent = project.description;

    description.append(heading, paragraph);

    const buttons = document.createElement("div");
    buttons.classList.add("project-buttons");

    const previewButton = document.createElement("button");
    previewButton.classList.add("preview-button");
    previewButton.textContent = "Live Preview";
    previewButton.type = "button";

    const exploreButton = document.createElement("a");
    exploreButton.classList.add("explore-button");
    exploreButton.textContent = "Explore Project";
    exploreButton.href = project.url;
    exploreButton.target = "_blank";
    exploreButton.rel = "noopener noreferrer";

    buttons.append(previewButton, exploreButton);

    card.append(display, description, buttons);

    let previewLoaded = false;
    let previewVisible = false;

    previewButton.addEventListener("click", () => {
        if (!previewLoaded) {
            iframe.src = project.url;
            previewLoaded = true;
        }

        previewVisible = !previewVisible;
        iframe.hidden = !previewVisible;
        thumbnail.hidden = previewVisible;

        previewButton.textContent = previewVisible ? "Hide Preview" : "Live Preview";
    });

    return card;
}