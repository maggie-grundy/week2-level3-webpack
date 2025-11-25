/* 
 import jsmodules
 create basic layout and apptend to dom


*/

import createHeader from "./components/header.js";
import createFooter from "./components/footer.js";
import { add } from "./utils/math.js";

function main() {
  //stuff required to run the app
  const root = document.getElementById("app-root");

  if (!root) {
    return;
  }
  //call individual functions that create our app components

  const appContainer = document.createElement("div");
  appContainer.className = "app-root";

  const header = createHeader();

  const resultParagraph = document.createElement("p");
  resultParagraph.textContent = `Example: add(2, 3) = ${add(2, 8)}`;

  const footer = createFooter();

  appContainer.appendChild(header);
  appContainer.appendChild(resultParagraph);
  appContainer.appendChild(footer);

  root.appendChild(appContainer);
}

main();
