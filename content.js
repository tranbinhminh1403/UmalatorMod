(function () {
  // Optional: Add any dynamic behavior here if needed
  console.log("Custom CSS injected for website enhancement.");

    // Add toggle-switch class to checkboxes
    const checkboxes = [document.getElementById('poskeep'), document.getElementById('showhp')];
    checkboxes.forEach((checkbox) => {
      if (checkbox) {
        checkbox.classList.add('toggle-switch');
      }
    });

  // hide/display topPane button
  const topPane = document.getElementById("topPane");
  if (topPane) {
    const newDiv = document.createElement("div");
    newDiv.id = "topPaneButton";
    newDiv.textContent = "Race setup";
    topPane.insertAdjacentElement("beforebegin", newDiv);
    newDiv.addEventListener("click", () => {
      topPane.style.display =
        topPane.style.display === "none" ? "flex" : "none";
    });
  } else {
    console.warn('Element with id="topPane" not found.');
  }

  // hide/display umaPane button
  const umaPane = document.getElementById("umaPane");
  if (umaPane) {
    const newDiv = document.createElement("div");
    newDiv.id = "umaPaneButton";
    newDiv.textContent = "Uma setup";
    umaPane.insertAdjacentElement("beforebegin", newDiv);
    newDiv.addEventListener("click", () => {
      umaPane.style.display =
        umaPane.style.display === "none" ? "flex" : "none";
    });
  } else {
    console.warn('Element with id="umaPane" not found.');
  }

  // Add GIF at bottom right
  const img = document.createElement('img');
  img.src = chrome.runtime.getURL('tenor.gif');
  img.id = 'agnas';
  document.body.appendChild(img);


})();
