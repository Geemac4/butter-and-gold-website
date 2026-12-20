document.addEventListener("DOMContentLoaded", function () {
  // Keep the page navigation smooth.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const productGrid = document.getElementById("product-grid");
  if (!productGrid) return;

  function showMessage(message) {
    productGrid.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.className = "loading-message";
    paragraph.textContent = message;
    productGrid.appendChild(paragraph);
  }

  function makeProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    if (product.image) {
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name || "Butter & Gold bakery product";
      image.loading = "lazy";
      image.addEventListener("error", function () {
        image.remove();
      });
      card.appendChild(image);
    }

    const details = document.createElement("div");
    details.className = "product-details";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category || "Our collection";

    const name = document.createElement("h3");
    name.textContent = product.name || "Bakery favourite";

    const description = document.createElement("p");
    description.textContent = product.description || "";

    const price = document.createElement("p");
    price.className = "product-price";
    const amount = Number(product.price);
    price.textContent = Number.isFinite(amount)
      ? "₦" + amount.toLocaleString("en-NG")
      : "Price on request";

    const order = document.createElement("a");
    order.className = "product-order";
    order.href = "https://wa.me/2348165309794?text=" +
      encodeURIComponent("Hello Butter & Gold, I would like to order " + (product.name || "a product") + ".");
    order.textContent = "Order on WhatsApp";

    details.append(category, name, description, price, order);
    card.appendChild(details);
    return card;
  }


  // Load optional business profile sections. Empty fields remain hidden.
  fetch("content/site.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load business information.");
      return response.json();
    })
    .then(function (site) {
      const profile = document.getElementById("business-profile-details");
      if (!profile) return;

      [
        ["about", "About Us"],
        ["vision", "Our Vision"],
        ["mission", "Our Mission"],
        ["core_values", "Our Core Values"]
      ].forEach(function (item) {
        const value = (site[item[0]] || "").trim();
        if (!value) return;

        const block = document.createElement("div");
        block.className = "business-profile-item";

        const heading = document.createElement("h3");
        heading.textContent = item[1];

        const paragraph = document.createElement("p");
        paragraph.textContent = value;

        block.append(heading, paragraph);
        profile.appendChild(block);
      });
    })
    .catch(function (error) {
      console.error(error);
    });

  fetch("content/products.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load the product catalogue.");
      return response.json();
    })
    .then(function (data) {
      if (!data || !Array.isArray(data.products) || data.products.length === 0) {
        showMessage("Our delicious collections are coming soon.");
        return;
      }
      productGrid.replaceChildren();
      data.products.forEach(function (product) {
        productGrid.appendChild(makeProductCard(product));
      });
    })
    .catch(function (error) {
      console.error(error);
      showMessage("Our collections are temporarily unavailable. Please check back soon.");
    });
});
