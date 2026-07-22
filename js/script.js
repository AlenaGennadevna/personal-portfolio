const translations = {
  en: {
    menu: {
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },

    hero: {
      firstName: "ALENA",
      lastName: "BOGDASHKINA",
      subtitle: "Junior Frontend Developer",
      description: "Learning, building and improving every day.",
      projectsButton: "View Projects",
    },

    skills: {
      title: "Skills",
    },

    projects: {
      title: "Projects",

      diorDescription: "Premium landing page created from a Figma design.",

      rosesDescription: "Commercial landing page with responsive layout.",

      todoDescription: "Task management application using Local Storage.",
    },

    contact: {
      title: "Contact",
      description: "Have a project or job opportunity? Let's get in touch.",
    },
  },

  ru: {
    menu: {
      skills: "Навыки",
      projects: "Проекты",
      contact: "Контакты",
    },

    hero: {
      firstName: "АЛЕНА",
      lastName: "БОГДАШКИНА",
      subtitle: "Junior Frontend Developer",
      description: "Постоянно учусь, создаю проекты и развиваюсь каждый день.",
      projectsButton: "Мои проекты",
    },

    skills: {
      title: "Навыки",
    },

    projects: {
      title: "Проекты",

      diorDescription: "Премиальный лендинг, созданный по макету Figma.",
      rosesDescription: "Коммерческий лендинг с адаптивной версткой.",
      todoDescription:
        "Приложение для управления задачами с использованием Local Storage.",
    },

    contact: {
      title: "Контакты",
      description: "Есть интересный проект или вакансия? Буду рада общению.",
    },
  },
};

const languageButtons = document.querySelectorAll(".header__language-button");

function changeLanguage(language) {
  document.documentElement.lang = language;

  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((element) => {
    const keys = element.dataset.i18n.split(".");

    const translation = translations[language][keys[0]][keys[1]];

    if (translation !== undefined) {
      element.textContent = translation;
    }
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language;

    changeLanguage(language);

    languageButtons.forEach((button) => {
      button.classList.remove("header__language-button--active");
    });

    button.classList.add("header__language-button--active");
  });
});
