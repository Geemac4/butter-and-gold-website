
document.addEventListener("DOMContentLoaded", async function () {

  const productGrid = document.getElementById("product-grid");

  // Load and display business information
  try {
    const response = await fetch("content/site.json");

    if (!response.ok) {
      throw new Error("Could not load website information.");
    }

    const site = await response.json();

    document.querySelector(".hero h1").textContent = site.hero_heading;
    document.querySelector(".hero-text").textContent = site.hero_description;

    document.querySelector(".story h2").textContent = site.about_heading;
    document.querySelector(".story > p:last-child").textContent = site.about_text;

    document.querySelector(".special-orders h2").textContent =
      site.special_orders_heading;

    document.querySelector(".special-orders p:not(.eyebrow)").textContent =
      site.special_orders_text;

    document.querySelector(".contact > p:not(.eyebrow)").textContent =
      site.contact_message;

    document.querySelectorAll(".location-note").forEach(function (item) {
      item.textContent = site.location;
    });

    document.querySelectorAll(".brand-name").forEach(function (item) {
      item.textContent = site.business_name;
    });

    document.querySelectorAll(".brand-description").forEach(function (item) {
      item.textContent = site.descriptor.toUpperCase();
    });

    document.querySelectorAll(".contact .primary-button").forEach(function (item) {
      item.href = "https://wa.me/" + site.whatsapp_number;
    });

  } catch (error) {
    console.error("Website information error:", error);
  }


  // Load and display products
  try {
    const response = await fetch("content/products.json");

    if (!response.ok) {
      throw new Error("Could not load products.");
    }

    const data = await response.json();

    productGrid.innerHTML = "";

    data.products.forEach(function (product) {

      const card = document.createElement("article");
      card.className = "product-card";

      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";

      const details = document.createElement("div");
      details.className = "product-details";

      const category = document.createElement("p");
      category.className = "product-category";
      category.textContent = product.category;

      const name = document.createElement("h3");
      name.textContent = product.name;

      const description = document.createElement("p");
      description.textContent = product.description;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = "₦" + Number(product.price).toLocaleString("en-NG");

      const order = document.createElement("a");
      order.className = "product-order";
      order.href = "https://wa.me/2348165309794?text=" +
        encodeURIComponent("Hello, I am interested in " + product.name);

      order.target = "_blank";
      order.rel = "noopener noreferrer";
      order.textContent = "Order on WhatsApp";

      details.append(category, name, description, price, order);
      card.append(image, details);
      productGrid.appendChild(card);

    });

  } catch (error) {
    productGrid.textContent = "Our collections are temporarily unavailable.";
    console.error("Product loading error:", error);
  }

});
