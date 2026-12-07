/*
  navigation.js

  Hash links such as #rooms switch views within index.html.
  Keeping one document lets the public form and reception share storage
  when learners open index.html directly from the extracted folder.
*/

$(function () {
  const views = document.querySelectorAll("[data-view]");
  const links = document.querySelectorAll("#siteNav a.nav-link");
  const signOutItem = document.getElementById("signOutItem");
  const main = document.getElementById("mainContent");

  // Show only the matching view and pass its name to the room and admin scripts.
  function showView() {
    const requested = location.hash.slice(1) || "home";
    if (requested === "dashboard" && !canOpenDashboard()) {
      location.replace("#login");
      return;
    }

    const view = Array.from(views).find(section => section.id === requested) || views[0];
    views.forEach(section => { section.hidden = section !== view; });

    links.forEach(function (link) {
      const current = link.hash === "#" + view.id;
      link.classList.toggle("active", current);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const menu = document.getElementById("siteNav");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    signOutItem.hidden = view.id !== "dashboard";
    document.dispatchEvent(new CustomEvent("hotel:view", { detail: view.id }));
  }

  window.addEventListener("hashchange", function () {
    showView();
    window.scrollTo(0, 0);
  });

  document.getElementById("skipToContent").addEventListener("click", function () {
    main.focus();
  });
  document.getElementById("backToTop").addEventListener("click", function () {
    window.scrollTo(0, 0);
  });

  showView();
});
