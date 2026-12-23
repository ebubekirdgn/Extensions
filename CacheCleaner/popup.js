
document.getElementById("clearBtn").addEventListener("click", async () => {
  const status = document.getElementById("status");
  const types = {};

  const options = [
    ["cache", "cache"],
    ["cookies", "cookies"],
    ["history", "history"],
    ["localStorage", "localStorage"],
    ["indexedDB", "indexedDB"]
  ];

  for (const [id, key] of options) {
    if (document.getElementById(id).checked) {
      types[key] = true;
    }
  }

  if (Object.keys(types).length === 0) {
    status.textContent = "Lütfen en az bir seçenek seç!";
    return;
  }

  status.textContent = "Temizleniyor...";

  try {
    await chrome.browsingData.remove(
      { since: 0 },
      types
    );

    status.textContent = "✓ Temizlik başarıyla tamamlandı!";
  } catch (error) {
    status.textContent = "Hata: " + error.message;
  }
});
