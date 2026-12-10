const projectSearch = document.querySelector('#project-search');
const noProjectsMessage = document.querySelector('#no-projects');

if (projectSearch) {
  function filterProjects() {
    const searchText = projectSearch.value.toLowerCase().trim();
    let visibleProjects = 0;

    document.querySelectorAll('.project-tile').forEach(function (card) {
      const projectName = card.dataset.projectName;
      const matches = projectName.includes(searchText);
      card.hidden = !matches;
      if (matches) visibleProjects += 1;
    });

    noProjectsMessage.hidden = visibleProjects !== 0;
  }

  projectSearch.addEventListener('input', filterProjects);
}

const projectDialog = document.querySelector('#project-dialog');
const projectForm = document.querySelector('#new-project-form');
const projectList = document.querySelector('#project-list');

if (projectDialog && projectForm) {
  const openProjectButton = document.querySelector('#open-project-dialog');
  function addProject(project) {
    const card = document.createElement('article');
    card.className = 'project-tile';
    card.dataset.projectName = project.name.toLowerCase();
    card.innerHTML = `
      <div class="tile-top">
        <div class="project-icon icon-purple"></div>
        <span class="status-pill status-planning">Planning</span>
      </div>
      <p class="eyebrow">PROJECT</p>
      <h2></h2>
      <p class="muted"></p>
      <div class="tile-bottom">
        <div class="avatar-stack" aria-label="Alex Morgan"><span>AM</span></div>
        <span class="muted">0 tasks</span>
      </div>
      <div class="progress-track"><span style="width: 0%"></span></div>
    `;
    card.querySelector('.project-icon').textContent = project.name.slice(0, 2).toUpperCase();
    const projectLink = document.createElement('a');
    projectLink.href = 'project-details.html';
    projectLink.className = 'project-detail-link';
    projectLink.textContent = project.name;
    card.querySelector('h2').appendChild(projectLink);
    card.querySelector('p.muted').textContent = project.description || 'No description yet.';
    projectList.insertBefore(card, noProjectsMessage);
  }

  openProjectButton.addEventListener('click', function () {
    projectDialog.hidden = false;
    document.querySelector('#project-name').focus();
  });

  function closeProjectForm() {
    projectDialog.hidden = true;
    projectForm.reset();
    openProjectButton.focus();
  }

  document.querySelector('#close-project-dialog').addEventListener('click', closeProjectForm);
  document.querySelector('#cancel-project').addEventListener('click', closeProjectForm);
  projectDialog.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeProjectForm();
  });
  projectForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.querySelector('#project-name').value.trim();
    if (!name) {
      document.querySelector('#project-name').focus();
      return;
    }
    const project = { name: name, description: document.querySelector('#project-description').value.trim() };
    addProject(project);
    projectSearch.value = '';
    filterProjects();
    closeProjectForm();
  });
}

