// The examples and links to the cropped screenshots also work without JavaScript.
const setup = document.getElementById("codex-setup");
for (const button of setup.querySelectorAll("[data-copy]")) {
  const example = document.getElementById(button.dataset.copy);
  const status = example.nextElementSibling;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(example.textContent);
      status.textContent = "コピーしました．";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(example);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "選択した文章をコピーしてください．";
    }
  });
}

const viewer = setup.querySelector("dialog");
if (viewer.showModal) {
  const panel = viewer.querySelector(".enlarged");
  const caption = viewer.querySelector("p");
  for (const link of setup.querySelectorAll("a.shot")) {
    link.title = "画像を拡大";
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = document.createElement("div");
      frame.className = link.className;
      for (const child of link.children) frame.append(child.cloneNode(true));
      const image = frame.querySelector("img");
      image.loading = "eager";
      const width = image.getAttribute("width");
      frame.style.setProperty("--native", width + "px");
      viewer.style.width = "calc(" + width + "px + 2rem)";
      panel.replaceChildren(frame);
      caption.textContent = image.alt + "．";
      viewer.showModal();
      viewer.scrollTop = 0;
      const mark = frame.querySelector("i");
      panel.scrollLeft = mark ? mark.offsetLeft + (mark.offsetWidth - panel.clientWidth) / 2 : 0;
      if (panel.scrollWidth > panel.clientWidth) {
        caption.textContent += " 画像は左右にスクロールできる．";
      }
    });
  }
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
