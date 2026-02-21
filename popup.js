document.getElementById("dockBtn").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const key = location.hostname + location.pathname;
        chrome.storage.local.set({ [key]: window.scrollY });
      }
    });
  
    const status = document.getElementById("status");
    if (status) {
      status.textContent = "Scroll docked!";
      status.style.color = "#4CAF50";
      setTimeout(() => (status.textContent = ""), 4000);
    }
  });
  
  
  const body = document.body;
  const toggle = document.getElementById("themeToggle");
  
  
  body.classList.add("dark");
  toggle.textContent = "🌙";
  
  if (toggle) {
    toggle.addEventListener("click", () => {
      const isDark = body.classList.contains("dark");
      body.classList.toggle("dark");
      body.classList.toggle("light");
      toggle.textContent = isDark ? "☀️" : "🌙";
    });
  }  