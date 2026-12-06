"use strict";

/* =========================================================
   Admas University - Bishoftu Campus
   Contents: helpers, icons, mobile menu, departments and
   course dialog, about, news, slider, registration,
   back to top, current menu link
   (the content lives in data.js, loaded before this file)
   ========================================================= */

// ---------- Helpers ----------
function $(id) {
    return document.getElementById(id);
}

// protects the page when data contains characters like < or &
function escapeHTML(value) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value).replace(/[&<>"']/g, function (ch) {
        return map[ch];
    });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// ---------- Icons (simple line icons, no extra files needed) ----------
const iconPaths = {
    cap: '<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
    book: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z"/><path d="M12 6v14"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    megaphone: '<path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    school: '<path d="M3 10l9-6 9 6"/><path d="M5 10v9h14v-9M9 19v-5h6v5"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
    leaf: '<path d="M20 4C10 4 5 9 5 19c9 0 15-5 15-15z"/><path d="M5 19c3-5 6-8 10-10"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.2 0 4 1.8 4 4"/>',
    clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>'
};

function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
        (iconPaths[name] || iconPaths.cap) + "</svg>";
}

const levelIcons = { undergraduate: "cap", postgraduate: "book", tvet: "wrench", distance: "laptop" };

// picks an icon from the department name, so the data stays clean
function departmentIcon(name) {
    const rules = [
        [/computer|software|cyber/i, "code"],
        [/hardware|network/i, "network"],
        [/hotel/i, "bed"],
        [/marketing|sales/i, "megaphone"],
        [/educat|edpm/i, "school"],
        [/rural/i, "users"],
        [/agricultur/i, "leaf"],
        [/economics/i, "chart"],
        [/project/i, "clipboard"],
        [/account|finance/i, "calculator"],
        [/business|mba/i, "briefcase"]
    ];
    for (let i = 0; i < rules.length; i++) {
        if (rules[i][0].test(name)) {
            return rules[i][1];
        }
    }
    return "cap";
}

function findLevel(levelId) {
    return levels.find(function (level) {
        return level.id === levelId;
    });
}

// ---------- Footer year ----------
$("year").textContent = new Date().getFullYear();

// ---------- Mobile menu ----------
const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

function setMenu(open) {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "Close" : "Menu";
}

menuToggle.addEventListener("click", function () {
    setMenu(!mainNav.classList.contains("open"));
});

mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", function (event) {
    const header = document.querySelector("header");
    if (mainNav.classList.contains("open") && !header.contains(event.target)) {
        setMenu(false);
    }
});

window.matchMedia("(min-width: 901px)").addEventListener("change", function (event) {
    if (event.matches) {
        setMenu(false);
    }
});

// ---------- Departments: pick a level, then see its cards ----------
const departmentList = $("departmentList");
const filtersBox = $("filters");
const searchBox = $("searchBox");
const closeLevel = $("closeLevel");
const noResults = $("noResults");
const levelAdmission = $("levelAdmission");

let activeLevel = "";
let searchText = "";

// the box under the cards (TVET has shared requirements, distance has none yet)
function renderLevelAdmission() {
    const level = findLevel(activeLevel);
    const info = level && level.admission;

    if (!info) {
        levelAdmission.hidden = true;
        levelAdmission.innerHTML = "";
        return;
    }

    const body = info.items
        ? "<ul>" + info.items.map(function (item) {
            return "<li>" + escapeHTML(item) + "</li>";
        }).join("") + "</ul>"
        : "<p>" + escapeHTML(MSG_ADMISSION_MISSING) + "</p>";

    levelAdmission.innerHTML = "<h3>" + escapeHTML(info.title) + "</h3>" + body;
    levelAdmission.hidden = false;
}

function renderDepartments() {
    // nothing is shown until a level is chosen
    if (activeLevel === "") {
        departmentList.innerHTML = "";
        noResults.hidden = true;
        levelAdmission.hidden = true;
        return;
    }

    const shown = [];
    departments.forEach(function (department, index) {
        const text = (department.name + " " + department.description).toLowerCase();
        if (department.level === activeLevel && text.includes(searchText)) {
            shown.push({ department: department, index: index });
        }
    });

    departmentList.innerHTML = shown.map(function (item) {
        return `
            <div class="card">
                <span class="card-icon">${icon(departmentIcon(item.department.name))}</span>
                <h3>${escapeHTML(item.department.name)}</h3>
                <p>${escapeHTML(item.department.description)}</p>
                <button type="button" class="btn btn-light btn-small" data-index="${item.index}">View courses</button>
            </div>
        `;
    }).join("");

    noResults.hidden = shown.length > 0;
    renderLevelAdmission();
}

// "8 programs" label, counted from the data
function levelCount(levelId) {
    const total = departments.filter(function (department) {
        return department.level === levelId;
    }).length;
    return total + (total === 1 ? " program" : " programs");
}

levels.forEach(function (level) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<span class="lvl-icon">${icon(levelIcons[level.id])}</span><strong>${escapeHTML(level.label)}</strong><span>${escapeHTML(level.note)}</span><span class="lvl-count">${levelCount(level.id)}</span>`;

    button.addEventListener("click", function () {
        activeLevel = level.id;
        filtersBox.classList.remove("waiting");
        searchText = "";
        searchBox.value = "";
        searchBox.hidden = false;
        closeLevel.hidden = false;

        filtersBox.querySelectorAll(".filter-btn").forEach(function (b) {
            b.classList.toggle("active", b === button);
            b.setAttribute("aria-pressed", String(b === button));
        });
        renderDepartments();
    });

    filtersBox.appendChild(button);
});

// Close: go back to the start, with no level chosen
closeLevel.addEventListener("click", function () {
    const lastButton = filtersBox.querySelector(".filter-btn.active");

    activeLevel = "";
    searchText = "";
    searchBox.value = "";
    searchBox.hidden = true;
    closeLevel.hidden = true;
    filtersBox.classList.add("waiting");

    filtersBox.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
    });
    renderDepartments();

    if (lastButton) {
        lastButton.focus();
    }
});

searchBox.addEventListener("input", function () {
    searchText = searchBox.value.trim().toLowerCase();
    renderDepartments();
});

// ---------- Course dialog ----------
const courseDialog = $("courseDialog");
const dialogBody = $("dialogBody");
let dialogDepartment = null;

function listHTML(items) {
    return "<ul>" + items.map(function (item) {
        return "<li>" + escapeHTML(item) + "</li>";
    }).join("") + "</ul>";
}

function openCourseDialog(department) {
    const level = findLevel(department.level);
    dialogDepartment = department;

    $("dialogLevel").textContent = level.label;
    $("dialogTitle").textContent = department.title || department.name;

    let html = "";

    if (department.courses) {
        department.courses.forEach(function (group) {
            html += "<h4>" + escapeHTML(group.heading) + "</h4>" + listHTML(group.items);
        });
    } else {
        html += "<h4>Courses</h4><p class=\"not-published\">" + escapeHTML(MSG_COURSES_MISSING) + "</p>";
    }

    // own requirements first, then the level's shared ones, otherwise "not published"
    let requirements = department.requirements;
    if (requirements === undefined) {
        requirements = level.admission && level.admission.items ? level.admission.items : null;
    }

    if (requirements === null) {
        html += "<h4>Admission requirements</h4><p class=\"not-published\">" + escapeHTML(MSG_ADMISSION_MISSING) + "</p>";
    } else if (requirements.length > 0) {
        html += "<h4>Admission requirements</h4>" + listHTML(requirements);
    }

    dialogBody.innerHTML = html;
    dialogBody.scrollTop = 0;
    document.documentElement.classList.add("modal-open");

    if (typeof courseDialog.showModal === "function") {
        courseDialog.showModal();
    } else {
        courseDialog.setAttribute("open", "");
    }
}

function closeCourseDialog() {
    if (typeof courseDialog.close === "function") {
        courseDialog.close();
    } else {
        courseDialog.removeAttribute("open");
        document.documentElement.classList.remove("modal-open");
    }
}

departmentList.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-index]");
    if (button) {
        openCourseDialog(departments[Number(button.dataset.index)]);
    }
});

courseDialog.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
});

// clicking the dark area outside the box closes it
courseDialog.addEventListener("click", function (event) {
    if (event.target === courseDialog) {
        closeCourseDialog();
    }
});

$("dialogX").addEventListener("click", closeCourseDialog);
$("dialogClose").addEventListener("click", closeCourseDialog);

// "Register for this program" fills in the form for the student
$("dialogRegister").addEventListener("click", function () {
    const department = dialogDepartment;
    closeCourseDialog();

    if (!department) {
        return;
    }

    showForm();
    levelSelect.value = department.level;
    fillDepartments(department.level);
    departmentSelect.value = department.name;
    setError("level", "");
    setError("department", "");

    $("register").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    setTimeout(function () {
        $("fullName").focus({ preventScroll: true });
    }, 400);
});

// ---------- About: timeline ----------
$("timeline").innerHTML = timelineSteps.map(function (step) {
    return `
        <div class="step">
            <span class="step-label">${escapeHTML(step.label)}</span>
            <h3>${escapeHTML(step.title)}</h3>
            <p>${escapeHTML(step.text)}</p>
        </div>
    `;
}).join("");

// ---------- News ----------
const newsList = $("newsList");
const newsDialog = $("newsDialog");
const NEWS_VISIBLE = 4;   // how many news cards show before "View more news"

newsList.innerHTML = newsItems.map(function (item, index) {
    const picture = item.image
        ? `<div class="news-thumb"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.imageAlt)}" loading="lazy"></div>`
        : `<div class="news-thumb logo"><img src="admas.png" alt=""></div>`;

    // announcements with details open a pop-up, the others link somewhere
    const action = item.details
        ? `<button type="button" class="btn btn-light btn-small" data-index="${index}">Read more</button>`
        : `<a class="btn btn-light btn-small" href="${escapeHTML(item.link)}">${escapeHTML(item.linkText)}</a>`;

    return `
        <article class="card"${index >= NEWS_VISIBLE ? " hidden" : ""}>
            ${picture}
            <div class="news-meta">
                <span class="news-tag">${escapeHTML(item.tag)}</span>
                <span>${escapeHTML(item.date || "")}</span>
            </div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.text)}</p>
            ${action}
        </article>
    `;
}).join("");

// "View more news" shows the cards after the first NEWS_VISIBLE, and hides them again
const newsMore = $("newsMore");
let newsExpanded = false;

newsMore.hidden = newsItems.length <= NEWS_VISIBLE;

newsMore.addEventListener("click", function () {
    newsExpanded = !newsExpanded;

    newsList.querySelectorAll(".card").forEach(function (card, index) {
        if (index >= NEWS_VISIBLE) {
            card.hidden = !newsExpanded;
        }
    });

    newsMore.textContent = newsExpanded ? "Show fewer news" : "View more news";
    newsMore.setAttribute("aria-expanded", String(newsExpanded));

    if (!newsExpanded) {
        $("news").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
});

newsList.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-index]");
    if (!button) {
        return;
    }

    const item = newsItems[Number(button.dataset.index)];
    $("newsDialogMeta").textContent = `${item.tag} \u00B7 ${item.date} (${item.dateEC})`;
    $("newsDialogTitle").textContent = item.title;
    $("newsDialogBody").innerHTML = `
        <img class="news-full" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.imageAlt)}">
        <p><a href="${escapeHTML(item.image)}" target="_blank" rel="noopener">Open the full image</a></p>
        <h4>${escapeHTML(item.detailsTitle)}</h4>
        ${listHTML(item.details)}
        ${item.note ? "<p>" + escapeHTML(item.note) + "</p>" : ""}
    `;
    $("newsDialogBody").scrollTop = 0;
    document.documentElement.classList.add("modal-open");
    newsDialog.showModal();
});

$("newsDialogX").addEventListener("click", function () {
    newsDialog.close();
});

$("newsDialogClose").addEventListener("click", function () {
    newsDialog.close();
});

// clicking the dark area outside the box closes it
newsDialog.addEventListener("click", function (event) {
    if (event.target === newsDialog) {
        newsDialog.close();
    }
});

newsDialog.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
});

// ---------- Image slider ----------
const slider = $("slider");
const slideCaption = $("slideCaption");
const dotsBox = $("dots");
const pauseBtn = $("pauseBtn");
const layers = [$("layerA"), $("layerB")];
const imageOk = [];     // true / false once we know if a photo loaded
let front = 1;          // index of the layer currently on top
let current = 0;
let timer = null;
let userPaused = reducedMotion.matches;   // no autoplay if the visitor prefers less motion
let hovering = false;
let focusInside = false;

function applyImage(layer, index) {
    if (imageOk[index] === false) {
        layer.style.backgroundImage = "";
        layer.classList.add("placeholder");
    } else {
        layer.classList.remove("placeholder");
        layer.style.backgroundImage = `url("${slides[index].image}")`;
    }
}

// find out early which photos exist, so we can show the logo for missing ones
slides.forEach(function (slide, index) {
    const probe = new Image();
    probe.onload = function () {
        imageOk[index] = true;
    };
    probe.onerror = function () {
        imageOk[index] = false;
        if (index === current) {
            applyImage(layers[front], index);
        }
    };
    probe.src = slide.image;
});

slides.forEach(function (slide, index) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", "Go to slide " + (index + 1));
    dot.addEventListener("click", function () {
        showSlide(index);
        updateAutoplay();
    });
    dotsBox.appendChild(dot);
});

function showSlide(index) {
    current = (index + slides.length) % slides.length;

    // cross-fade: the hidden layer gets the new photo, then fades in
    const next = 1 - front;
    applyImage(layers[next], current);
    layers[next].classList.add("on");
    layers[front].classList.remove("on");
    front = next;

    slideCaption.textContent = slides[current].caption;

    dotsBox.querySelectorAll(".dot").forEach(function (dot, i) {
        dot.classList.toggle("active", i === current);
        if (i === current) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

// one place decides if the slideshow should be running
function updateAutoplay() {
    clearInterval(timer);
    timer = null;

    const shouldRun = !userPaused && !hovering && !focusInside && !document.hidden;
    if (shouldRun) {
        timer = setInterval(function () {
            showSlide(current + 1);
        }, 5000);
    }
}

function setPaused(paused) {
    userPaused = paused;
    pauseBtn.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
    pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    // screen readers hear slide changes only when the slideshow is not moving by itself
    slideCaption.setAttribute("aria-live", paused ? "polite" : "off");
    updateAutoplay();
}

$("nextBtn").addEventListener("click", function () {
    showSlide(current + 1);
    updateAutoplay();
});

$("prevBtn").addEventListener("click", function () {
    showSlide(current - 1);
    updateAutoplay();
});

pauseBtn.addEventListener("click", function () {
    setPaused(!userPaused);
});

slider.addEventListener("mouseenter", function () {
    hovering = true;
    updateAutoplay();
});

slider.addEventListener("mouseleave", function () {
    hovering = false;
    updateAutoplay();
});

slider.addEventListener("focusin", function () {
    focusInside = true;
    updateAutoplay();
});

slider.addEventListener("focusout", function (event) {
    if (!slider.contains(event.relatedTarget)) {
        focusInside = false;
        updateAutoplay();
    }
});

document.addEventListener("visibilitychange", updateAutoplay);

slider.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
        showSlide(current + 1);
        updateAutoplay();
    }
    if (event.key === "ArrowLeft") {
        showSlide(current - 1);
        updateAutoplay();
    }
});

let touchStartX = 0;

slider.addEventListener("touchstart", function (event) {
    touchStartX = event.touches[0].clientX;
}, { passive: true });

slider.addEventListener("touchend", function (event) {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 50) {
        showSlide(distance < 0 ? current + 1 : current - 1);
        updateAutoplay();
    }
}, { passive: true });

showSlide(0);
setPaused(userPaused);

// ---------- Registration form ----------
const form = $("registerForm");
const levelSelect = $("level");
const departmentSelect = $("department");
const confirmation = $("confirmation");
const summaryBox = $("summary");
const submitBtn = $("submitBtn");
const formStatus = $("formStatus");
let lastRegistration = null;

levels.forEach(function (level) {
    const option = document.createElement("option");
    option.value = level.id;
    option.textContent = level.label;
    levelSelect.appendChild(option);
});

// fills the department list with only the programs of the chosen level
function fillDepartments(levelId) {
    if (levelId === "") {
        departmentSelect.innerHTML = '<option value="" disabled selected hidden>Choose a level first</option>';
        departmentSelect.disabled = true;
        return;
    }

    departmentSelect.innerHTML = '<option value="" disabled selected hidden>Choose a department</option>';

    departments
        .filter(function (department) {
            return department.level === levelId;
        })
        .forEach(function (department) {
            const option = document.createElement("option");
            option.value = department.name;
            option.textContent = department.name;
            departmentSelect.appendChild(option);
        });

    departmentSelect.disabled = false;
}

function setError(field, message) {
    $(field + "Error").textContent = message;
    const input = $(field);
    if (message) {
        input.setAttribute("aria-invalid", "true");
    } else {
        input.removeAttribute("aria-invalid");
    }
}

// each rule returns an error message, or "" when the value is fine
const validators = {
    fullName: function () {
        const value = $("fullName").value.trim();
        if (!/^\p{L}[\p{L}\s.'-]{2,}$/u.test(value)) {
            return "Enter your full name using letters only (at least 3 letters).";
        }
        return "";
    },
    email: function () {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("email").value.trim())) {
            return "Enter a valid email address, like name@example.com.";
        }
        return "";
    },
    phone: function () {
        const value = $("phone").value.replace(/[\s-]/g, "");
        if (!/^(\+251|0)[79]\d{8}$/.test(value)) {
            return "Enter a valid phone number, like 0912345678.";
        }
        return "";
    },
    level: function () {
        return levelSelect.value === "" ? "Choose a program level." : "";
    },
    department: function () {
        return departmentSelect.value === "" ? "Choose a department." : "";
    }
};

function validateField(field) {
    const message = validators[field]();
    setError(field, message);
    return message === "";
}

// check on leaving a field, and clear an error as soon as it is fixed
Object.keys(validators).forEach(function (field) {
    const input = $(field);
    input.addEventListener("blur", function () {
        if (input.value !== "") {
            validateField(field);
        }
    });
    input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
            validateField(field);
        }
    });
});

levelSelect.addEventListener("change", function () {
    fillDepartments(levelSelect.value);
    validateField("level");
    setError("department", "");
});

const STORAGE_KEY = "admasRegistrations";

function loadRegistrations() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveRegistrations(list) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
        // storage can be blocked (private mode); the registration still works
    }
}

/*
  Right now a registration is only kept in THIS browser (localStorage).
  It does not reach the campus yet. To send it to a real place, replace
  the body of this function with a fetch() to your server, Google Forms,
  Formspree, Supabase, etc. and return its promise:

      return fetch("https://your-server.example/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
      }).then(function (response) {
          if (!response.ok) { throw new Error("Request failed"); }
      });
*/
function sendRegistration(data) {
    const list = loadRegistrations();
    list.push(data);
    saveRegistrations(list);
    return Promise.resolve(data);
}

// Reference IDs are checked against the ones already saved in this browser,
// so they never repeat here. Once a server is connected, let the server
// create the ID instead, so they are unique across all devices.
function makeReferenceId() {
    const used = loadRegistrations().map(function (item) {
        return item.reference;
    });
    const year = new Date().getFullYear();
    let id = "";

    for (let attempt = 0; attempt < 100; attempt++) {
        let number;
        if (window.crypto && window.crypto.getRandomValues) {
            number = window.crypto.getRandomValues(new Uint32Array(1))[0] % 9000 + 1000;
        } else {
            number = Math.floor(Math.random() * 9000) + 1000;
        }
        id = "AU-BSH-" + year + "-" + number;
        if (!used.includes(id)) {
            return id;
        }
    }

    // all 4-digit numbers are taken: add the time so it is still unique
    return id + "-" + Date.now().toString().slice(-4);
}

function formatDate(date) {
    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit", hour12: false
    }).format(date);
}

// tells the student what to bring, depending on the level
function nextStepText(levelId) {
    if (levelId === "tvet") {
        return "Next step: Keep your reference ID and bring your grade 9 to 12 transcripts, your 12th-grade certificate and two passport-size photographs to the Bishoftu Campus registrar to complete enrollment.";
    }
    return "Next step: Keep your reference ID and bring your academic documents to the Bishoftu Campus registrar to complete enrollment.";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";

    // validate every field, then jump to the first problem
    let firstInvalid = "";
    Object.keys(validators).forEach(function (field) {
        if (!validateField(field) && firstInvalid === "") {
            firstInvalid = field;
        }
    });

    if (firstInvalid !== "") {
        $(firstInvalid).focus();
        return;
    }

    const levelId = levelSelect.value;
    const registration = {
        reference: makeReferenceId(),
        submitted: formatDate(new Date()),
        fullName: $("fullName").value.trim().replace(/\s+/g, " "),
        email: $("email").value.trim(),
        phone: $("phone").value.replace(/[\s-]/g, ""),
        level: levelId,
        levelLabel: findLevel(levelId).label,
        department: departmentSelect.value,
        nextStep: nextStepText(levelId)
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Registering...";

    sendRegistration(registration)
        .then(function () {
            showConfirmation(registration);
            form.reset();
            fillDepartments("");
        })
        .catch(function () {
            formStatus.textContent = "We could not send your registration. Check your connection and try again.";
        })
        .then(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Register";
        });
});

function showConfirmation(registration) {
    lastRegistration = registration;
    $("confirmName").textContent = registration.fullName;
    $("nextStep").textContent = registration.nextStep;

    const rows = [
        ["Reference ID", registration.reference],
        ["Submitted", registration.submitted],
        ["Full name", registration.fullName],
        ["Email", registration.email],
        ["Phone", registration.phone],
        ["Program level", registration.levelLabel],
        ["Department", registration.department]
    ];

    summaryBox.innerHTML = "";
    rows.forEach(function (row) {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = row[0];
        detail.textContent = row[1];
        summaryBox.appendChild(term);
        summaryBox.appendChild(detail);
    });

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
    $("confirmTitle").focus({ preventScroll: true });
}

function showForm() {
    confirmation.hidden = true;
    form.hidden = false;
}

$("downloadBtn").addEventListener("click", function () {
    if (!lastRegistration) {
        return;
    }

    const r = lastRegistration;
    const text = [
        "Admas University - Bishoftu Campus",
        "Registration confirmation",
        "",
        "Reference ID: " + r.reference,
        "Submitted: " + r.submitted,
        "Full name: " + r.fullName,
        "Email: " + r.email,
        "Phone: " + r.phone,
        "Program level: " + r.levelLabel,
        "Department: " + r.department,
        "",
        r.nextStep,
        ""
    ].join("\r\n");

    const file = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "registration-" + r.reference + ".txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
});

$("printBtn").addEventListener("click", function () {
    window.print();
});

$("newRegBtn").addEventListener("click", function () {
    showForm();
    $("fullName").focus();
});

// ---------- Back to top and current menu link ----------
const toTop = $("toTop");
const menuLinks = document.querySelectorAll("#mainNav a");
const lastLink = menuLinks[menuLinks.length - 1];

function markCurrent(hash) {
    menuLinks.forEach(function (link) {
        const isCurrent = link.getAttribute("href") === hash;
        link.classList.toggle("current", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

let scrollQueued = false;

function onScroll() {
    toTop.classList.toggle("show", window.scrollY > 400);

    // the footer is short, so at the very bottom of the page it is the current place
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
        markCurrent(lastLink.getAttribute("href"));
    }
}

window.addEventListener("scroll", function () {
    if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(function () {
            scrollQueued = false;
            onScroll();
        });
    }
}, { passive: true });

toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            markCurrent("#" + entry.target.id);
        }
    });
}, { rootMargin: "-50% 0px -50% 0px" });

menuLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
        sectionObserver.observe(section);
    }
});

onScroll();

// ---------- Scroll reveal: parts of the page fade in when they come into view ----------
if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealSelector = "section > h2, .pick-label, .toolbar, .about-layout, " +
        ".apply-intro, .apply-steps li, #newsList .card, " +
        ".register-intro, .register-layout > *";
    const staggerSelector = ".apply-steps li, #newsList .card, .register-layout > *";

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
                return;
            }
            const item = entry.target;
            item.classList.add("visible");
            observer.unobserve(item);

            // when it has finished, remove the helper classes so hover effects work normally
            const wait = 800 + parseFloat(item.style.transitionDelay || 0) * 1000;
            setTimeout(function () {
                item.classList.remove("reveal", "visible");
                item.style.transitionDelay = "";
            }, wait);
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(revealSelector).forEach(function (item) {
        if (item.matches(staggerSelector)) {
            // cards in a row come in one after another
            const position = Array.from(item.parentElement.children).indexOf(item);
            item.style.transitionDelay = Math.min(position * 0.12, 0.4) + "s";
        }
        item.classList.add("reveal");
        revealObserver.observe(item);
    });
}

// ---------- Numbers at a glance (always match the data) ----------
$("statLevels").textContent = levels.length;
$("statPrograms").textContent = departments.length;

// a department can be offered at several levels, so count each name only once
const departmentNames = [];
departments.forEach(function (department) {
    if (!departmentNames.includes(department.name)) {
        departmentNames.push(department.name);
    }
});
$("statDepartments").textContent = departmentNames.length;

// ---------- Footer "Built by": scroll down so the names are in view when it opens ----------
const builtBy = document.querySelector(".built-by");

builtBy.addEventListener("toggle", function () {
    if (builtBy.open) {
        builtBy.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "end" });
    }
});
