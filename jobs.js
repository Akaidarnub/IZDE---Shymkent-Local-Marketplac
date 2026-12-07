
/* =====================================
   IZDE — JOBS MODULE
   Жұмыс және вакансиялар бөлімі
===================================== */

const IZDEJobs = (() => {
  const STORAGE_KEY = "izde_jobs_v1";

  let jobs = [];

  function loadJobs() {
    try {
      jobs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      jobs = [];
    }

    if (!Array.isArray(jobs)) jobs = [];
  }

  function saveJobs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function addJob(data) {
    if (!data || !data.title || !data.company) {
      return { success: false, message: "Міндетті ақпаратты толтырыңыз." };
    }

    const job = {
      id: "job_" + Date.now(),
      title: String(data.title).trim(),
      company: String(data.company).trim(),
      city: String(data.city || "Шымкент").trim(),
      salary: String(data.salary || "Келісімді").trim(),
      type: String(data.type || "Толық жұмыс күні").trim(),
      description: String(data.description || "").trim(),
      phone: String(data.phone || "").trim(),
      createdAt: new Date().toISOString()
    };

    jobs.unshift(job);
    saveJobs();

    return { success: true, job };
  }

  function searchJobs(keyword = "", city = "") {
    const query = keyword.toLowerCase().trim();
    const location = city.toLowerCase().trim();

    return jobs.filter(job => {
      const text = (
        job.title + " " +
        job.company + " " +
        job.description
      ).toLowerCase();

      return text.includes(query) &&
        job.city.toLowerCase().includes(location);
    });
  }

  function render(containerId, keyword = "", city = "") {
    const container = document.getElementById(containerId);

    if (!container) {
      console.warn("IZDE Jobs: контейнер табылмады:", containerId);
      return;
    }

    const results = searchJobs(keyword, city);

    if (!results.length) {
      container.innerHTML = `
        <p class="jobs-empty">
          Әзірге вакансия жоқ.
        </p>
      `;
      return;
    }

    container.innerHTML = results.map(job => `
      <article class="izde-job-card">
        <h3>${escapeHTML(job.title)}</h3>
        <p>🏢 ${escapeHTML(job.company)}</p>
        <p>📍 ${escapeHTML(job.city)}</p>
        <p>💰 ${escapeHTML(job.salary)}</p>
        <p>🕒 ${escapeHTML(job.type)}</p>
        <p>${escapeHTML(job.description)}</p>
        ${job.phone ? `
          <a href="tel:${escapeHTML(job.phone)}">
            Жұмыс берушімен байланысу
          </a>
        ` : ""}
      </article>
    `).join("");
  }

  function getAll() {
    return [...jobs];
  }

  loadJobs();

  return {
    addJob,
    searchJobs,
    render,
    getAll,
    loadJobs
  };
})();

window.IZDEJobs = IZDEJobs;

<script src="./jobs.js"></script>

і </body> 
