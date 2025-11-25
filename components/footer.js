/** @returns {HTMLElement} */

export default function Footer() {
  const footer = document.createElement('footer');
  footer.className = "app-footer";

  const text = document.createElement('h1');
  text.textContent = "Footer text here~";

  footer.appendChild(text);
  return footer;
}


/* Not required */
// export default createFooter;