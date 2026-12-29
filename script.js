const translations = {
  es: {
    theme: "Modo claro", darkMode: "Modo oscuro", eyebrow: "Currículum · 2026",
    headline: "Estudiante de Ingeniería de Software · Java y Rust",
    location: "Málaga, España ↗",
    print: "Descargar PDF", "nav-profile": "Perfil", "nav-experience": "Experiencia",
    "nav-projects": "Proyectos", "nav-education": "Formación", "nav-skills": "Habilidades",
    "about-kicker": "01 · Sobre mí", "about-title": "Perfil",
    "about-copy": "Estudiante de Ingeniería de Software en la Universidad de Málaga, con especial interés en Java, Rust, diseño de software y arquitecturas limpias. Disfruto convirtiendo ideas en implementaciones reales, desde proyectos académicos hasta herramientas de desarrollo asistido por IA.",
    "experience-kicker": "02 · Trayectoria", "experience-title": "Experiencia",
    "experience-item": "Sin experiencia laboral", "experience-meta": "Prácticas pendientes",
    "experience-copy": "Aún no he comenzado las prácticas. La experiencia práctica de proyectos académicos y personales está descrita en la sección siguiente.",
    "projects-kicker": "03 · Trabajo seleccionado", "projects-title": "Proyectos destacados",
    "open-project": "Ver proyecto ↗",
    "project-ai": "Plantillas ODD y SDD para desarrollo asistido por IA, con una aplicación que crea proyectos locales a partir de ellas.",
    "tag-ai": "Desarrollo con IA",
    "project-bancosol": "Aplicación académica para gestionar campañas de recogida de alimentos, desarrollada en varias versiones.",
    "project-urbanpulse": "Aplicación web para notificar incidencias urbanas y gestionar su seguimiento.",
    "education-kicker": "04 · Formación", "education-title": "Educación",
    degree: "Ingeniería de Software", ongoing: "Último curso · En curso", university: "Universidad de Málaga ↗",
    "cert-title": "Iniciación al desarrollo con IA", "cert-label": "Certificado",
    "skills-kicker": "05 · Tecnologías", "skills-title": "Habilidades",
    "languages-title": "Lenguajes", "frameworks-title": "Frameworks y testing",
    "tools-title": "Herramientas y entornos", "focus-title": "Áreas de interés",
    "focus-copy": "Arquitecturas limpias · diseño de software · desarrollo asistido por IA",
    "spoken-title": "Idiomas", "spoken-copy": "Español · Nativo · Inglés · B2",
    footer: "Jorge · Currículum online · 2026", printTitle: "Imprimir o guardar como PDF"
  },
  en: {
    theme: "Light mode", darkMode: "Dark mode", eyebrow: "Résumé · 2026",
    headline: "Software Engineering Student · Java & Rust", location: "Málaga, Spain ↗",
    print: "Download PDF", "nav-profile": "Profile", "nav-experience": "Experience",
    "nav-projects": "Projects", "nav-education": "Education", "nav-skills": "Skills",
    "about-kicker": "01 · About", "about-title": "Profile",
    "about-copy": "Software Engineering student at the University of Málaga, particularly interested in Java, Rust, software design, and clean architecture. I enjoy turning ideas into working implementations, from academic projects to AI-assisted development tools.",
    "experience-kicker": "02 · Background", "experience-title": "Experience",
    "experience-item": "No professional experience yet", "experience-meta": "Internship pending",
    "experience-copy": "I have not started my internship yet. Practical experience from academic and personal projects is described in the next section.",
    "projects-kicker": "03 · Selected work", "projects-title": "Featured projects",
    "open-project": "View project ↗",
    "project-ai": "ODD and SDD templates for AI-assisted development, with an app that creates local projects from those templates.",
    "tag-ai": "AI-assisted development",
    "project-bancosol": "Academic application for managing food collection campaigns, built in several versions.",
    "project-urbanpulse": "Web application for reporting urban issues and managing their follow-up.",
    "education-kicker": "04 · Education", "education-title": "Education",
    degree: "Software Engineering", ongoing: "Final year · In progress", university: "University of Málaga ↗",
    "cert-title": "Introduction to AI Development", "cert-label": "Certificate",
    "skills-kicker": "05 · Technology", "skills-title": "Skills",
    "languages-title": "Languages", "frameworks-title": "Frameworks & testing",
    "tools-title": "Tools & environments", "focus-title": "Areas of interest",
    "focus-copy": "Clean architecture · software design · AI-assisted development",
    "spoken-title": "Spoken languages", "spoken-copy": "Spanish · Native · English · B2",
    footer: "Jorge · Online résumé · 2026", printTitle: "Print or save as PDF"
  }
};
const page = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
let language = "es";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  page.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  const languageButton = document.getElementById("language-toggle");
  languageButton.textContent = language === "es" ? "EN" : "ES";
  languageButton.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
  themeButton.textContent = page.dataset.theme === "light" ? translations[language].darkMode : translations[language].theme;
  document.title = language === "es" ? "Jorge — Ingeniería de Software" : "Jorge — Software Engineering";
}

document.getElementById("language-toggle").addEventListener("click", () => {
  setLanguage(language === "es" ? "en" : "es");
});
themeButton.addEventListener("click", () => {
  const light = page.dataset.theme !== "light";
  page.dataset.theme = light ? "light" : "dark";
  themeButton.textContent = light ? translations[language].darkMode : translations[language].theme;
  themeButton.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
});
document.getElementById("print-button").addEventListener("click", () => window.print());
window.addEventListener("beforeprint", () => {
  document.title = translations[language].printTitle + " — Jorge";
});
window.addEventListener("afterprint", () => {
  document.title = language === "es" ? "Jorge — Ingeniería de Software" : "Jorge — Software Engineering";
});
