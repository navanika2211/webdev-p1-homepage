import { courses, profile, projects, skills } from "./data.js";
import {
  getSavedTheme,
  renderList,
  renderProjects,
  renderSkills,
  setTheme
} from "./ui.js";

function setupThemeToggle() {
  // you use js-theme-toggle here but themeToggle in other pages consider using the same name 
  const btn = document.querySelector(".js-theme-toggle");
  const current = getSavedTheme();

  setTheme(current);
  if (btn) btn.textContent = current === "dark" ? "☀️ Light" : "🌙 Dark";

  btn?.addEventListener("click", () => {
    const next = getSavedTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    btn.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
  });
}

function fillProfile() {
  const nameEl = document.querySelector(".js-name");
  const titleEl = document.querySelector(".js-title");
  const introEl = document.querySelector(".js-intro");

  if (nameEl) nameEl.textContent = profile.name;
  if (titleEl) titleEl.textContent = profile.title;
  if (introEl) introEl.textContent = profile.intro;
}

function renderHomeSections() {
  const skillsEl = document.querySelector(".js-skills");
  const coursesEl = document.querySelector(".js-courses");

  if (skillsEl) renderSkills(skills, skillsEl);
  if (coursesEl) renderList(courses, coursesEl);
}

function setupProjectsPage() {
  const grid = document.querySelector(".js-projects-grid");
  const input = document.querySelector(".js-filter");

  if (!grid) return;

  renderProjects(projects, grid);

  input?.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const hay = `${p.title} ${p.desc} ${p.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
    renderProjects(filtered, grid);
  });
}

function setYear() {
  const yearEl = document.querySelector(".js-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function init() {
  setupThemeToggle();
  fillProfile();
  renderHomeSections();
  setupProjectsPage();
  setYear();
}

document.addEventListener("DOMContentLoaded", init);
