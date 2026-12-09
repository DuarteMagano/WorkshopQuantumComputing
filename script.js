(() => {
  "use strict";

  const content = window.SITE_CONTENT;
  const programme = window.PROGRAMME;
  const speakers = window.SPEAKERS;

  const byId = (id) => document.getElementById(id);

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const renderGeneralContent = () => {
    byId("page-title").textContent = content.title;
    byId("hero-host").textContent = content.host;
    document.querySelectorAll("[data-hero-dates]").forEach((node) => {
      node.textContent = content.dates;
    });
    document.querySelectorAll("[data-hero-location]").forEach((node) => {
      node.textContent = content.location;
    });

    const about = byId("about-copy");
    content.about.forEach((paragraph) => about.append(element("p", "", paragraph)));

    const practical = byId("practical-list");
    content.practical.forEach((item) => {
      const row = element("div", "practical-row");
      row.append(element("dt", "", item.label), element("dd", "", item.value));
      practical.append(row);
    });

    const organizers = byId("organizer-list");
    content.organizers.forEach((name) => organizers.append(element("li", "", name)));

    const contact = byId("contact-link");
    contact.textContent = content.contactEmail;
    contact.href = `mailto:${content.contactEmail}`;

    const logos = byId("logo-list");
    content.logos.forEach((logo) => {
      const item = element("div", "logo-item");
      const image = element("img");
      image.src = logo.src;
      image.alt = logo.alt;
      image.loading = "lazy";
      item.append(image);
      logos.append(item);
    });
  };

  const renderProgramme = () => {
    const container = byId("programme-content");

    programme.forEach((day) => {
      const article = element("article", "programme-day");
      const header = element("header");
      header.append(element("h3", "", day.day), element("p", "", day.date));

      const list = element("ol", "schedule-list");
      day.items.forEach((item) => {
        const row = element("li", "schedule-item");
        const details = element("div");
        details.append(element("p", "schedule-title", item.title));
        if (item.placeholder) {
          details.append(element("span", "placeholder-note", "Provisional placeholder"));
        }
        row.append(element("span", "schedule-time", item.time), details);
        list.append(row);
      });

      article.append(header, list);
      container.append(article);
    });
  };

  const renderSpeakers = () => {
    const container = byId("speaker-list");

    speakers.forEach((speaker) => {
      const article = element("article", "speaker-card");
      const portrait = element("div", "speaker-portrait");

      if (speaker.photo) {
        portrait.classList.add("has-image");
        const image = element("img");
        image.src = speaker.photo;
        image.alt = `Portrait of ${speaker.name}`;
        image.loading = "lazy";
        portrait.append(image);
      } else {
        portrait.textContent = "Portrait forthcoming";
      }

      const details = element("div", "speaker-details");
      const name = element(speaker.link ? "a" : "h3", "speaker-name", speaker.name);
      if (speaker.link) {
        name.href = speaker.link;
        name.target = "_blank";
        name.rel = "noreferrer";
      }

      const affiliation = [speaker.role, speaker.institution].filter(Boolean).join(" · ");
      details.append(
        name,
        element("p", "speaker-affiliation", affiliation),
        element("p", "speaker-talk", speaker.talkTitle),
        element("p", "speaker-abstract", speaker.abstract)
      );

      article.append(portrait, details);
      container.append(article);
    });
  };

  const setupNavigation = () => {
    const button = document.querySelector(".menu-toggle");
    const nav = byId("site-nav");

    button.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  };

  renderGeneralContent();
  renderProgramme();
  renderSpeakers();
  setupNavigation();
})();
