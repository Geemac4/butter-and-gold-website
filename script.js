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

  function showMessage(message) {
    if (!productGrid) return;
    productGrid.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.className = "loading-message";
    paragraph.textContent = message;
    productGrid.appendChild(paragraph);
  }

  let businessInfo = {
    business_name: "our business",
    whatsapp: "08165309794"
  };

  function getWhatsAppNumber(number) {
    let digits = String(number || "").replace(/\D/g, "");
    if (digits.startsWith("0")) digits = "234" + digits.slice(1);
    else if (!digits.startsWith("234")) digits = "234" + digits;
    return digits;
  }

  function makeProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    if (product.image) {
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name || "Business product";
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
    name.textContent = product.name || "Our product";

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
    const message = "Hello " + (businessInfo.business_name || "there") +
      ", I would like to order " + (product.name || "a product") + ".";
    order.href = "https://wa.me/" + getWhatsAppNumber(businessInfo.whatsapp) +
      "?text=" + encodeURIComponent(message);
    order.textContent = "Order on WhatsApp";

    details.append(category, name, description, price, order);
    card.appendChild(details);
    return card;
  }

  function loadProducts() {
    if (!productGrid) return;
    fetch("content/products.json")
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load the product catalogue.");
        return response.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.products) || data.products.length === 0) {
          showMessage("Our products will be available soon.");
          return;
        }
        productGrid.replaceChildren();
        data.products.forEach(function (product) {
          productGrid.appendChild(makeProductCard(product));
        });
      })
      .catch(function (error) {
        console.error(error);
        showMessage("Our products are temporarily unavailable. Please check back soon.");
      });
  }

  function updateBusinessBranding(site) {
    const businessName = (site.business_name || "").trim();
    const descriptor = (site.descriptor || "").trim();
    const tagline = (site.tagline || "").trim();
    const description = (site.description || "").trim();

    if (businessName) {
      document.querySelectorAll(".brand-name").forEach(function (element) {
        element.textContent = businessName;
      });
      const footerName = document.getElementById("footer-business-name");
      if (footerName) footerName.textContent = businessName;
    }

    if (descriptor) {
      document.querySelectorAll(".brand-description").forEach(function (element) {
        element.textContent = descriptor;
      });
    }

    if (tagline) {
      const heroTagline = document.getElementById("hero-tagline");
      const footerTagline = document.getElementById("footer-tagline");
      if (heroTagline) heroTagline.textContent = tagline;
      if (footerTagline) footerTagline.textContent = tagline;
    }

    if (description) {
      const heroDescription = document.getElementById("hero-description");
      if (heroDescription) heroDescription.textContent = description;
    }

    const pageTitle = document.getElementById("page-title");
    if (pageTitle && (businessName || descriptor)) {
      pageTitle.textContent = [businessName, descriptor].filter(Boolean).join(" | ");
    }

    const metaDescription = document.getElementById("meta-description");
    if (metaDescription && description) metaDescription.content = description;
  }

  function updateContactDetails(site) {
    const whatsappNumber = getWhatsAppNumber(site.whatsapp || site.phone);
    const contactLink = document.getElementById("contact-whatsapp");
    if (contactLink && whatsappNumber) {
      contactLink.href = "https://wa.me/" + whatsappNumber;
    }

    const address = site.address || "";
    ["hero-address", "contact-address"].forEach(function (id) {
      const element = document.getElementById(id);
      if (element) {
        if (address) element.textContent = address;
        else element.hidden = true;
      }
    });

    const phoneElement = document.getElementById("contact-phone");
    if (phoneElement) {
      if (site.phone) {
        const phoneLink = document.createElement("a");
        phoneLink.href = "tel:" + String(site.phone).replace(/[^+\d]/g, "");
        phoneLink.textContent = site.phone;
        phoneElement.replaceChildren(phoneLink);
      } else {
        phoneElement.hidden = true;
      }
    }

    const hoursElement = document.getElementById("opening-hours");
    if (hoursElement) {
      if (site.opening_hours && String(site.opening_hours).trim()) {
        hoursElement.textContent = "Opening Hours: " + String(site.opening_hours).trim();
        hoursElement.hidden = false;
      } else {
        hoursElement.hidden = true;
      }
    }
  }

  // Load editable business information and optional profile sections.
  fetch("content/site.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load business information.");
      return response.json();
    })
    .then(function (site) {
      businessInfo = Object.assign(businessInfo, site || {});
      updateBusinessBranding(businessInfo);
      updateContactDetails(businessInfo);

      const profile = document.getElementById("business-profile-details");
      if (profile) {
        [
          ["about", "About Us"],
          ["vision", "Our Vision"],
          ["mission", "Our Mission"],
          ["core_values", "Our Core Values"]
        ].forEach(function (item) {
          const value = (businessInfo[item[0]] || "").trim();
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
      }
      loadProducts();
    })
    .catch(function (error) {
      console.error(error);
      loadProducts();
    });
});
