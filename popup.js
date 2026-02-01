
const SHEET_URL = "";
const WEB_APP_URL = "";

document.getElementById("save").addEventListener("click", () => {
  const data = {
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    platform: document.getElementById("platform").value,
    link: document.getElementById("link").value
  };

  fetch(WEB_APP_URL, {
    method: "POST",
    body: JSON.stringify(data)
  })
    .then(() => {
      alert("Saved successfully ✅");
      window.close();
    })
    .catch(() => {
      alert("Failed to save ❌");
    });
});

document.getElementById("openSheet").addEventListener("click", () => {
  chrome.tabs.create({ url: SHEET_URL });
});
