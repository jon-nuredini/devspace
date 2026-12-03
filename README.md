# DevSpace

DevSpace is a collaborative workspace concept for development teams. It brings projects, tasks and team members together in one place, making it easier to follow work and see what comes next.

This repository contains the first phase of the project: a front-end prototype built with HTML, CSS and JavaScript.

## Getting started

Open `index.html` in a web browser. From the landing page, choose **Log in** or **Get started** to enter the prototype.

No installation or build step is required.

## Features

- Landing page introducing DevSpace
- Sign-in and account creation pages
- Dashboard with a team overview and example projects
- Project search and a form for adding projects
- Project details page
- Workspace with a project selector, task filter and form for adding tasks

## Current limitations

The prototype runs entirely in the browser and uses example content. Sign-in and registration open the dashboard without authenticating a user.

Projects and tasks added through the forms remain visible only while their page is open. They are lost when the page is refreshed or when the user navigates away.

The workspace selector contains the existing example projects. Newly added projects do not appear in the selector, and all project cards open the same example details page.

## Next phase

The project is planned to expand into a full application with a back end and MySQL. The next phase will focus on authentication, persistent projects and tasks, and project-specific data.