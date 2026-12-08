// -----------------------------
// DARK MODE
// -----------------------------
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "☀" : "☾";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀";
}

// -----------------------------
// MOBILE MENU
// -----------------------------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    function setMenu(open) {
        navLinks.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        menuToggle.textContent = open ? "✕" : "☰"; 
    }

    menuToggle.addEventListener("click", () => {
        setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 750) setMenu(false);
    });
}

// -----------------------------
// INTERACTIVE SKILLS & TIMELINE
// -----------------------------
const skillTabs = document.querySelectorAll(".skill-tab");
const skillPanels = document.querySelectorAll(".skill-panel");

skillTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        skillTabs.forEach(item => item.classList.remove("active"));
        skillPanels.forEach(panel => panel.classList.remove("active"));
        tab.classList.add("active");
        const panel = document.getElementById(tab.dataset.skill);
        if (panel) panel.classList.add("active");
    });
});

const timelineNodes = document.querySelectorAll(".tl-node");
const timelinePanels = document.querySelectorAll(".tl-panel");
const timelineDetail = document.getElementById("tl-detail");
const timelineClose = document.querySelector(".tl-close");

function resetTimelineNodes() {
    timelineNodes.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
    });
}

if (timelineDetail) {
    timelineNodes.forEach(node => {
        node.addEventListener("click", () => {
            const panel = document.getElementById(node.dataset.target);
            if (!panel) return;
            const isOpen = timelineDetail.classList.contains("open") && node.classList.contains("active");
            if (isOpen) {
                timelineDetail.classList.remove("open");
                resetTimelineNodes();
            } else {
                resetTimelineNodes();
                timelinePanels.forEach(p => p.classList.remove("active"));
                node.classList.add("active");
                node.setAttribute("aria-pressed", "true");
                panel.classList.add("active");
                timelineDetail.classList.add("open");
                timelineDetail.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    if (timelineClose) {
        timelineClose.addEventListener("click", () => {
            timelineDetail.classList.remove("open");
            resetTimelineNodes();
            document.querySelector(".tl-track").scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }
}

// -----------------------------
// AUTOMATIC COPYRIGHT YEAR
// -----------------------------
document.querySelectorAll(".copyright").forEach(item => {
    item.textContent = `© ${new Date().getFullYear()} Chloe. All rights reserved.`;
});