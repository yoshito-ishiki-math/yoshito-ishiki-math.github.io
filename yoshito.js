// Show the selected language and hide the other language.
function translation(argLang) {
  if (argLang !== 'en' && argLang !== 'ja') return;
  const elements = document.getElementsByClassName("cngLang");

  for (let i = 0; i < elements.length; i++) {
    // A switch button's label language differs from the view in which it appears.
    const displayLanguage = elements[i].getAttribute("data-display-lang") || elements[i].getAttribute("lang");
    const isSelectedLanguage = displayLanguage === argLang;
    elements[i].style.display = isSelectedLanguage ? "" : "none";
  }

  // Tell browsers and screen readers which language is currently displayed.
  if (elements.length) document.documentElement.lang = argLang;
  try {
    localStorage.setItem('site-language', argLang);
  } catch {
    // Language switching also works when browser storage is unavailable.
  }
}

// Copy citation text while keeping it selectable when JavaScript is unavailable.
async function copyText(elementId, button) {
  const element = document.getElementById(elementId);
  let status = button.parentElement.querySelector('.copy-status');
  if (!status) {
    status = document.createElement('p');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    button.parentElement.appendChild(status);
  }
  const japanese = button.closest('[lang]')?.lang === 'ja';
  try {
    if (!element || !navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(element.textContent.trim());
    status.textContent = japanese ? 'コピーしました。' : 'Copied.';
  } catch {
    status.textContent = japanese
      ? 'コピーできませんでした。引用文を選択してコピーしてください。'
      : 'Could not copy. Please select and copy the citation text.';
  }
}

let initialLanguage = 'en';
try {
  const savedLanguage = localStorage.getItem('site-language');
  if (savedLanguage === 'en' || savedLanguage === 'ja') initialLanguage = savedLanguage;
} catch {
  // Keep the default when browser storage is unavailable.
}
translation(initialLanguage);
