// The page works without this: it shows the copy buttons and makes them copy.
document.documentElement.classList.add("js");

for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.querySelector("span");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(`${document.getElementById(button.dataset.copy).textContent.trim()}\n`);
      label.textContent = "Copied";
    } catch {
      label.textContent = "Couldn’t copy";
    }
    setTimeout(() => { label.textContent = "Copy"; }, 2000);
  });
}
