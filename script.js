const headerHTML = `
<header class="site-header">
  
   <button class="menu-btn" aria-label="Open menu">
      <svg style="color: #CCCCCC;" fill="currentColor" viewBox="0 0 448 512" width="24">
        <path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z" />
      </svg>
   </button>
    
  <span style="color: #CCCCCC;">marquezb@sheridancollege.ca | (647) 551-4445 | Mississauga, ON</span>
</header>

<aside class="sidebar">
  <a class="nav-link" href="./static/images/kevin-marquez-resume.pdf" target="_blank" rel="noopener">Resume</a>
  <a class="nav-link" href="https://www.linkedin.com/in/marquezb-kevin/" target="_blank" rel="noopener">LinkedIn</a>
  <a href="index.html#top">Home</a>
  <a href="index.html#about">About Me</a>
  <a href="index.html#projects">Projects</a>
  <a class="submenu" href="./atdataset.html">  Autotrader Dataset Dashboard</a>
  <a class="submenu" href="./screener.html">  Yahoo Finance Stock Dashboard</a>
  <a class="submenu" href="./volumescreener.html">  Google Sheets Unusual Volume Screener</a>
</aside>
`;

document.body.insertAdjacentHTML("afterbegin", headerHTML);

const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");

let closeTimer;

function openSidebar() {
  clearTimeout(closeTimer);
  sidebar.classList.add("open");
}

function closeSidebarSoon() {
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => sidebar.classList.remove("open"), 100);
}

[menuBtn, sidebar].forEach((el) => {
  el.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") openSidebar();
  });
  el.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") closeSidebarSoon();
  });
});

menuBtn.addEventListener("click", (e) => {
  if (e.pointerType !== "mouse") sidebar.classList.toggle("open");
});

sidebar.addEventListener("click", (e) => {
  if (e.target.tagName === "A") sidebar.classList.remove("open");
});
