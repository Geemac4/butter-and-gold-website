
document.addEventListener("DOMContentLoaded", function () {

  // Smooth navigation for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Product display will be connected to products.json
  const productGrid = document.getElementById("product-grid");

  if (productGrid) {
    productGrid.innerHTML =
      '<p class="loading-message">Our delicious collections are coming soon.</p>';
  }

});
