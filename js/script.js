document.body.classList.add("js-enabled");

const header = document.querySelector(".navbar-dark");
const menuToggle = document.getElementById("navbarSupportedContent");

const updateHeader = () => {
    if (header) {
        header.classList.toggle("navbarDark", window.scrollY >= 100);
    }
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

document.addEventListener("click", (event) => {
    const link = event.target.closest(".nav-item .nav-link");

    if (link && menuToggle && window.innerWidth < 992) {
        menuToggle.classList.remove("show");
        menuToggle.style.height = "";

        const menuButton = document.querySelector(".navbar-toggler");
        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
        }
    }
}, true);

const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const experienceTimeline = document.getElementById("experienceTimeline");

const renderProfessionalExperience = () => {
    if (!experienceTimeline || !Array.isArray(window.professionalExperience)) {
        return;
    }

    experienceTimeline.innerHTML = window.professionalExperience.map((experience, index) => {
        const details = experience.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("");
        const tags = experience.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
        const links = (experience.links || []).map((link) =>
            `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
        ).join("");
        const siteLink = experience.site
            ? `<a class="experience-site" href="${escapeHtml(experience.site)}" target="_blank" rel="noopener noreferrer">Official site ↗</a>`
            : "";

        return `
            <details class="experience-card" data-index="${index}">
                <summary>
                    <span class="experience-logo" data-mark="${escapeHtml(experience.mark)}">
                        <img src="${escapeHtml(experience.logo)}" alt="${escapeHtml(experience.company)} logo">
                    </span>
                    <span class="experience-summary">
                        <span class="experience-company">${escapeHtml(experience.company)}</span>
                        <span class="experience-role">${escapeHtml(experience.role)}</span>
                    </span>
                    <span class="experience-period">${escapeHtml(experience.period)}</span>
                    <span class="experience-toggle" aria-hidden="true">+</span>
                </summary>
                <div class="experience-card-body">
                    <div class="experience-meta">
                        <span>${escapeHtml(experience.location)}</span>
                        <span>${escapeHtml(experience.period)}</span>
                    </div>
                    <p class="experience-summary-copy">${escapeHtml(experience.summary)}</p>
                    <ul class="experience-details">${details}</ul>
                    <div class="experience-footer">
                        <div class="experience-tags">${tags}</div>
                        <div class="experience-links">${siteLink}${links}</div>
                    </div>
                    ${experience.note ? `<p class="experience-note">${escapeHtml(experience.note)}</p>` : ""}
                </div>
            </details>
        `;
    }).join("");

    experienceTimeline.querySelectorAll(".experience-logo img").forEach((logo) => {
        const useFallback = () => {
            logo.parentElement.classList.add("is-fallback");
            logo.remove();
        };

        logo.addEventListener("error", useFallback, { once: true });

        if (logo.complete && logo.naturalWidth === 0) {
            useFallback();
        }
    });
};

renderProfessionalExperience();

const revealTargets = document.querySelectorAll(
    "#experience .experience-heading, #experience .experience-card, section > .container > h1, #about .about-intro-grid, #about .about-block, #about .personal-journey, #services .card, #portfolio .card, #apps .card, #research .card, #footer"
);

revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach((element) => revealObserver.observe(element));
} else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
}
