/** @returns {HTMLElement} */

 function createHeader() {
  const header = document.createElement("header");
  header.className = "app-header";

  const text = document.createElement('h1');
  text.textContent = "Webpack Bundler Demo";

  const subtitle =  document.createElement('p');
  subtitle.textContent = "This small app is bundled with Webpack and uses multiple modules.";

  const subtitle2 = document.createElement('p');
  subtitle2.textContent = "New Element created in development";

  header.appendChild(title);
  header.appendChild(subtitle);
  header.appendChild(subtitle2);



  return header;
}


/* Not required */
export default createHeader;