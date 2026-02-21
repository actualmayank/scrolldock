
window.addEventListener("beforeunload", () => {
    chrome.storage.local.set({
      [location.hostname + location.pathname]: window.scrollY
    });
  });
  
  
  window.addEventListener("load", () => {
    const key = location.hostname + location.pathname;
    chrome.storage.local.get([key], (result) => {
      if (result[key] !== undefined) {
        window.scrollTo({ top: result[key], behavior: "smooth" });
      }
    });
  });  