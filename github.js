// Hintayin na ma-load ang buong HTML document bago paganahin ang script
document.addEventListener("DOMContentLoaded", function () {
  // Kunin lahat ng tab links at tab contents
  const tabLinks = document.querySelectorAll(".tab-link");
  const tabContents = document.querySelectorAll(".tab-content");

  // Mag-loop sa bawat tab link para lagyan ng event listener
  tabLinks.forEach(function (tab) {
    // Kapag ang isang tab link ay na-click...
    tab.addEventListener("click", function () {
      // 1. Alisin ang 'active' class sa lahat ng tab links
      tabLinks.forEach((item) => item.classList.remove("active"));

      // 2. Idagdag ang 'active' class sa na-click na tab link
      tab.classList.add("active");

      // 3. Kunin ang target content ID mula sa 'data-tab' attribute
      const targetTab = tab.getAttribute("data-tab");

      // 4. Itago ang lahat ng tab content
      tabContents.forEach(function (content) {
        content.classList.remove("active");
      });

      // 5. Ipakita lamang ang content na tumutugma sa na-click na tab
      document.getElementById(targetTab).classList.add("active");
    });
  });
});

// galing ito sa Simple Website ang code na ito
/*
 * Functionality for the Dropdown Menu
 */

// Function to toggle the dropdown's visibility
function toggleDropdown() {
  document.getElementById("guidesDropdown").classList.toggle("show");
}

// Get the button and add a click listener
const dropdownBtn = document.querySelector(".dropdown-btn");
if (dropdownBtn) {
  dropdownBtn.addEventListener("click", function (event) {
    // Stop the event from bubbling up to the window
    event.stopPropagation();
    toggleDropdown();
  });
}

// Close the dropdown if the user clicks outside of it
window.onclick = function (event) {
  if (!event.target.matches(".dropdown-btn")) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }
};
