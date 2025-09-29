/* ===========================
   Global Frontend Script
   Works safely for all HTML pages
   =========================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ----------------------------
     1. Responsive Navigation Menu
  ---------------------------- */
  function initMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open"); // CSS class 'open' shows/hides menu
    });
  }
  initMenu();

  /* ----------------------------
     2. Logout Button
  ---------------------------- */
  function initLogout() {
    const logoutBtn = document.getElementById("logout");
    if (!logoutBtn) return;

    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("userSession");
      window.location.href = "LoginPage.html";
    });
  }
  initLogout();

  /* ----------------------------
     3. Form Validation
  ---------------------------- */
  function initFormValidation() {
    document.querySelectorAll("form.needs-validation").forEach(form => {
      form.addEventListener("submit", e => {
        if (!form.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          alert("Please fill in all required fields.");
        }
      });
    });
  }
  initFormValidation();

  /* ----------------------------
     4. Page-Specific Hooks
  ---------------------------- */
  function initPageScripts() {
    const currentPage = window.location.pathname.split("/").pop();

    switch (currentPage) {
      case "Dashboard.html":
        console.log("Dashboard loaded");
        // Example: fetch dashboard data
        break;

      case "Profile.html":
        console.log("Profile page loaded");
        // Example: load profile details
        break;

      case "ResultPage.html":
        console.log("Result page loaded");
        break;

      case "SavedJobs.html":
        console.log("Saved Jobs page loaded");
        break;

      // Add more cases for other pages if needed
    }
  }
  initPageScripts();

  /* ----------------------------
     5. Smooth Scroll for Anchor Links
  ---------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }
  initSmoothScroll();

  /* ----------------------------
     6. Show Current Year in Footer
  ---------------------------- */
  function initFooterYear() {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }
  }
  initFooterYear();

});

/* ----------------------------
   7. Optional: Safe fetch wrapper
   Prevents errors when running locally without a server
---------------------------- */
async function safeFetch(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (err) {
    console.warn(`Fetch failed for ${url}: ${err}`);
    return null;
  }
}

