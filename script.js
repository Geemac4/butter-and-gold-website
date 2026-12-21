document.addEventListener("DOMContentLoaded", function () {
  const currentPage = document.body.getAttribute("data-page");
  document.querySelectorAll(".main-nav a").forEach(function (link) {
    const target = link.getAttribute("data-page-link");
    if (target === currentPage) link.classList.add("active");
  });

  const menuButton = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("primary-navigation");
  if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      mainNav.classList.toggle("is-open", !isOpen);
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        mainNav.classList.remove("is-open");
      });
    });
  }
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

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
    whatsapp: ""
  };

  function getWhatsAppNumber(number) {
    let digits = String(number || "").replace(/\D/g, "");
    if (!digits) return "";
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
    const whatsappNumber = getWhatsAppNumber(businessInfo.whatsapp);
    if (whatsappNumber) {
      order.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
      order.textContent = "Enquire on WhatsApp";
    } else {
      order.href = "contact.html";
      order.textContent = "Make an Enquiry";
    }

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
        const page = document.body.getAttribute("data-page");
        const products = page === "home"
          ? data.products.filter(function (product) { return product.featured; }).slice(0, 3)
          : data.products;
        if (!products.length) {
          showMessage("Our products will be available soon.");
          return;
        }
        products.forEach(function (product) {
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

    const aboutHeading = document.getElementById("about-heading");
    if (aboutHeading && site.business_name) aboutHeading.textContent = "About " + site.business_name;
    const aboutIntro = document.getElementById("about-intro");
    if (aboutIntro && site.about) aboutIntro.textContent = site.about;

    const pageTitle = document.getElementById("page-title");
    if (pageTitle && (businessName || descriptor)) {
      pageTitle.textContent = [businessName, descriptor].filter(Boolean).join(" | ");
    }

    const metaDescription = document.getElementById("meta-description");
    if (metaDescription && description) metaDescription.content = description;
  }

  function updateVisualIdentity(site) {
    const root = document.documentElement;
    const themes = {
      elegant: {
        "--gold": "#c5a36a", "--dark-gold": "#a7834e", "--cocoa": "#38271f",
        "--ivory": "#f8f4eb", "--cream": "#eee5d6", "--white": "#fffdf9", "--brown": "#6b5143"
      },
      fresh: {
        "--gold": "#829b78", "--dark-gold": "#587451", "--cocoa": "#263b30",
        "--ivory": "#f5f7ef", "--cream": "#e5ebdc", "--white": "#ffffff", "--brown": "#526653"
      },
      bold: {
        "--gold": "#c7a65b", "--dark-gold": "#a88435", "--cocoa": "#17263d",
        "--ivory": "#f4f6fa", "--cream": "#e5eaf1", "--white": "#ffffff", "--brown": "#46556b"
      },
      warm: {
        "--gold": "#c77b59", "--dark-gold": "#a85d3e", "--cocoa": "#452b25",
        "--ivory": "#fbf4ec", "--cream": "#f0e2d4", "--white": "#fffdfa", "--brown": "#765548"
      }
    };
    const selectedTheme = themes[site.color_theme || "elegant"] || themes.elegant;
    Object.keys(selectedTheme).forEach(function (variable) {
      root.style.setProperty(variable, selectedTheme[variable]);
    });
    const customColours = {
      "--cocoa": site.brand_primary,
      "--gold": site.brand_secondary,
      "--dark-gold": site.brand_accent,
      "--ivory": site.brand_background,
      "--cream": site.brand_surface
    };
    Object.keys(customColours).forEach(function (variable) {
      const value = String(customColours[variable] || "").trim();
      if (/^#[0-9a-fA-F]{6}$/.test(value)) root.style.setProperty(variable, value);
    });

    ["header-logo", "footer-logo"].forEach(function (id) {
      const logo = document.getElementById(id);
      if (logo) {
        if (site.logo) {
          logo.src = site.logo;
          logo.hidden = false;
        } else {
          logo.hidden = true;
        }
      }
    });

    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto && site.hero_image) heroPhoto.src = site.hero_image;

    const gallery = document.getElementById("gallery-grid");
    if (gallery && Array.isArray(site.gallery_images) && site.gallery_images.length) {
      gallery.replaceChildren();
      site.gallery_images.forEach(function (item) {
        if (!item || !item.image) return;
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.alt || "Business gallery photograph";
        image.loading = "lazy";
        gallery.appendChild(image);
      });
    }

    const social = document.getElementById("social-links");
    if (social) {
      social.replaceChildren();
      (Array.isArray(site.social_links) ? site.social_links : []).forEach(function (item) {
        if (!item || !item.platform || !item.url) return;
        const link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.platform;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        social.appendChild(link);
      });
      social.hidden = social.childElementCount === 0;
    }
  }

  function updateContactDetails(site) {
    const whatsappNumber = getWhatsAppNumber(site.whatsapp || site.phone);
    const contactLink = document.getElementById("contact-whatsapp");
    if (contactLink) {
      if (whatsappNumber) {
        contactLink.href = "https://wa.me/" + whatsappNumber;
        contactLink.hidden = false;
      } else {
        contactLink.hidden = true;
      }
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
      updateVisualIdentity(businessInfo);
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
