// ======================================
// MUHAMMADALI ADHAMJONOV PORTFOLIO
// JAVASCRIPT
// ======================================

const DEFAULT_PROJECTS = [
    {
        id: 1,
        title: "BMW loyiha sayti",
        category: "Avtomobil",
        url: "https://adkhamjonovnibmwgaqilgansayti.netlify.app",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
        desc: "BMW avtomobillari mavzusidagi veb-loyiha."
    },
    {
        id: 2,
        title: "Apple loyiha sayti",
        category: "Texnologiya",
        url: "https://appplesayti.netlify.app/",
        image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800",
        desc: "Apple mahsulotlari mavzusidagi veb-sayt."
    },
    {
        id: 3,
        title: "Fast Food",
        category: "Oziq-ovqat",
        url: "https://fastfood1111.netlify.app/",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        desc: "Fast food mavzusidagi loyiha."
    },
    {
        id: 4,
        title: "Mega Zoo",
        category: "Hayvonot olami",
        url: "https://zoo09.netlify.app/",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800",
        desc: "Hayvonot bog‘i mavzusidagi sayt."
    },
    {
        id: 5,
        title: "Firdavs Fast Food",
        category: "Oziq-ovqat",
        url: "https://firdavsfastfood.netlify.app",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
        desc: "Fast food loyihasi."
    },
    {
        id: 6,
        title: "Web loyiha 06",
        category: "Veb-sayt",
        url: "https://4723747234.netlify.app/",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        desc: "Amaliy veb-loyiha."
    },
    {
        id: 7,
        title: "Web loyiha 07",
        category: "Veb-sayt",
        url: "https://6173612.netlify.app",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        desc: "Amaliy veb-loyiha."
    },
    {
        id: 8,
        title: "Fast Delivery",
        category: "Yetkazib berish",
        url: "https://fastdalivery.netlify.app/",
        image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800",
        desc: "Yetkazib berish xizmati mavzusidagi sayt."
    },
    {
        id: 9,
        title: "New Games",
        category: "O‘yin",
        url: "https://newgames-murex.vercel.app/",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
        desc: "O‘yinlar mavzusidagi loyiha."
    }
];

// ELEMENTLAR
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const STORAGE_KEY = "ma_portfolio_projects_v1";

let projects = DEFAULT_PROJECTS;

try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) projects = JSON.parse(saved);
} catch (error) {
    console.warn("Saqlangan loyihalarni o‘qib bo‘lmadi:", error);
}

// XAVFSIZ MATN
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// HAVOLANI TEKSHIRISH
function safeURL(value) {
    try {
        const url = new URL(value);
        if (url.protocol === "http:" || url.protocol === "https:") {
            return url.href;
        }
    } catch (error) {}
    return "";
}

// MA'LUMOTLARNI SAQLASH
function saveProjects() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (error) {
        showToast("Ma’lumotni saqlashda xatolik!");
    }
}

// XABAR CHIQARISH
function showToast(message) {
    const toast = $("#toast");

    if (!toast) {
        alert(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// LOYIHALARNI CHIQARISH
function renderProjects(filter = "all") {
    const container = $("#projectsGrid");

    if (!container) return;

    const filtered = projects.filter(project => {
        if (filter === "all") return true;

        return String(project.category)
            .toLowerCase()
            .includes("veb");
    });

    container.innerHTML = filtered.map(project => {
        const image = safeURL(project.image) ||
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800";

        const link = safeURL(project.url);

        return `
            <article class="project">
                <img src="${image}"
                     alt="${escapeHTML(project.title)}"
                     loading="lazy">

                <div class="pbody">
                    <small>${escapeHTML(project.category)}</small>

                    <h3>${escapeHTML(project.title)}</h3>

                    <p>${escapeHTML(project.desc)}</p>

                    <a href="${link}"
                       target="_blank"
                       rel="noopener noreferrer">
                       Saytni ochish ↗
                    </a>
                </div>
            </article>
        `;
    }).join("");

    const count = $("#projectCount");

    if (count) count.textContent = projects.length;
}

// SAHIFALAR
function navigate() {
    let page = location.hash.substring(1) || "home";

    if (!document.getElementById(page)) {
        page = "home";
    }

    $$(".page").forEach(section => {
        section.style.display =
            section.id === page ? "block" : "none";
    });

    const nav = $("#nav");

    if (nav) nav.classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("hashchange", navigate);

// MOBIL MENYU
const menuButton = $("#menuBtn");

if (menuButton) {
    menuButton.addEventListener("click", () => {
        $("#nav")?.classList.toggle("open");
    });
}

// NAVIGATSIYA
$$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        $("#nav")?.classList.remove("open");
    });
});

// FILTERLAR
$$(".filter").forEach(button => {
    button.addEventListener("click", () => {
        $$(".filter").forEach(item => {
            item.classList.toggle("active", item === button);
        });

        renderProjects(button.dataset.filter);
    });
});

// ADMIN MODAL
const modal = $("#adminModal");

$("#adminOpen")?.addEventListener("click", () => {
    modal?.classList.add("show");
});

$("#adminClose")?.addEventListener("click", () => {
    modal?.classList.remove("show");
});

$("#shade")?.addEventListener("click", () => {
    modal?.classList.remove("show");
});

// ADMIN KIRISH
function loginAdmin() {
    const password = $("#password")?.value;
    const error = $("#loginError");

    if (password === "Adhamjonov17!") {
        $("#login").hidden = true;
        $("#panel").hidden = false;

        if (error) error.textContent = "";

        renderAdminList();
        showToast("Admin panelga xush kelibsiz!");
    } else {
        if (error) {
            error.textContent = "Parol noto‘g‘ri!";
        }
    }
}

$("#loginBtn")?.addEventListener("click", loginAdmin);

$("#password")?.addEventListener("keydown", event => {
    if (event.key === "Enter") loginAdmin();
});

// ADMIN LOYIHALARI
function renderAdminList() {
    const list = $("#adminList");

    if (!list) return;

    list.innerHTML = projects.map(project => `
        <div class="adminrow">
            <span>${escapeHTML(project.title)}</span>

            <button
                type="button"
                data-delete-project="${project.id}">
                O‘chirish
            </button>
        </div>
    `).join("");

    list.querySelectorAll("[data-delete-project]").forEach(button => {
        button.addEventListener("click", () => {
            const id = Number(button.dataset.deleteProject);

            projects = projects.filter(project => project.id !== id);

            saveProjects();
            renderProjects();
            renderAdminList();

            showToast("Loyiha o‘chirildi!");
        });
    });
}

// YANGI LOYIHA QO‘SHISH
$("#addProject")?.addEventListener("click", () => {
    const title = $("#newTitle").value.trim();
    const category = $("#newCategory").value.trim();
    const url = safeURL($("#newUrl").value.trim());
    const imageText = $("#newImage").value.trim();
    const description = $("#newDesc").value.trim();

    if (!title || !url) {
        showToast("Loyiha nomi va to‘g‘ri havola kiriting!");
        return;
    }

    if (imageText && !safeURL(imageText)) {
        showToast("Rasm havolasi noto‘g‘ri!");
        return;
    }

    const newProject = {
        id: Date.now(),
        title: title,
        category: category || "Veb-sayt",
        url: url,
        image: imageText || "",
        desc: description || "Yangi portfolio loyihasi."
    };

    projects.unshift(newProject);

    saveProjects();
    renderProjects();
    renderAdminList();

    $("#newTitle").value = "";
    $("#newCategory").value = "";
    $("#newUrl").value = "";
    $("#newImage").value = "";
    $("#newDesc").value = "";

    showToast("Yangi loyiha qo‘shildi!");
});

// ADMIN CHIQISH
$("#logout")?.addEventListener("click", () => {
    $("#login").hidden = false;
    $("#panel").hidden = true;
    $("#password").value = "";

    modal?.classList.remove("show");

    showToast("Admin paneldan chiqdingiz.");
});

// ALOQA FORMASI
$("#contactForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const form = new FormData(event.target);

    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(
        "Portfolio saytidan xabar: " + name
    );

    const body = encodeURIComponent(
        "Ism: " + name +
        "\nEmail: " + email +
        "\nXabar: " + message
    );

    const status = $("#formStatus");

    if (status) {
        status.textContent =
            "Xabarni yuborish uchun pochta dasturi ochilmoqda.";
    }

    window.location.href =
        "mailto:?subject=" + subject + "&body=" + body;
});

// YIL
const year = $("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// BOSHLANG‘ICH ISHGA TUSHIRISH
document.addEventListener("DOMContentLoaded", () => {
    navigate();
    renderProjects();
});

renderProjects();

console.log("Muhammadali Portfolio JavaScript ishga tushdi!");