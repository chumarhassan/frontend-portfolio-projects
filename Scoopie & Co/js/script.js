const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const orderForm = document.querySelector(".order-form");
const successMessage = document.querySelector(".form-success");
const eventDateInput = document.querySelector('input[name="eventDate"]');
const splash = document.querySelector(".page-splash");
const cookieBanner = document.querySelector(".cookie-banner");
const cookieAccept = document.querySelector(".cookie-accept");
const cookieSettingsButtons = document.querySelectorAll("[data-cookie-settings]");
const cookieConsentKey = "scoopieCookiesAcceptedV2";
const menuFlyer = document.querySelector(".rm-container");

const isPagesFolder = window.location.pathname.includes("/pages/");
const assetPrefix = isPagesFolder ? "../" : "";
const pagePrefix = isPagesFolder ? "" : "pages/";
const imageAsset = (fileName) => `${assetPrefix}assets/images/${fileName}`;

// Navbar scroll effect
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  window.addEventListener("scroll", () => {
    // Smaller threshold to make it feel more responsive
    if (window.scrollY > 15) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });
}




const cakeOptions = (sixInch, eightInch, tenInch) => [
  { label: "6 inches", price: `${sixInch} kr` },
  { label: "8 inches", price: `${eightInch} kr` },
  { label: "10 inches", price: `${tenInch} kr` }
];

const packageOption = (label, price, amount = null, packageSize = 1) => ({
  label,
  price,
  amount,
  packageSize
});

const makeProduct = ({ name, category, file, description, options, requestMode = "existing", quantity = null }) => ({
  name,
  category,
  file,
  description,
  options,
  requestMode,
  quantity,
  priceLabel: options.length > 1 ? `From ${options[0].price}` : options[0].price,
  priceDetail: options.map((option) => `${option.label}: ${option.price}`).join(" / ")
});

const scoopieProducts = [
  makeProduct({ name: "Vanilla", category: "Classic Cakes", file: "updated_vanilla.jpeg", description: "Soft vanilla sponge with a clean, elegant flavor that works beautifully for birthdays, fika and family tables.", options: cakeOptions(420, 670, 920) }),
  makeProduct({ name: "Simple Vanilla", category: "Classic Cakes", file: "updated_simple_vanilla.jpeg", description: "A gentle vanilla cake for customers who want something classic, light and sweet.", options: cakeOptions(420, 670, 920) }),
  makeProduct({ name: "Chocolate", category: "Classic Cakes", file: "updated_chocolate.jpeg", description: "Rich chocolate cake with a homemade cocoa finish for birthdays, fika and family celebrations.", options: cakeOptions(430, 680, 930) }),
  makeProduct({ name: "Dark Chocolate", category: "Classic Cakes", file: "updated_dark_chocolate.jpeg", description: "A deeper cocoa cake for chocolate lovers who prefer a rich and bold taste.", options: cakeOptions(440, 690, 950) }),
  makeProduct({ name: "Nutella", category: "Classic Cakes", file: "updated_nutella.jpeg", description: "Chocolate hazelnut layers made for parties, dessert tables and comfort-sweet cravings.", options: cakeOptions(450, 700, 970) }),
  makeProduct({ name: "Strawberry", category: "Classic Cakes", file: "updated_strawberry.jpeg", description: "Fresh strawberry flavor with a soft celebration look for birthdays and spring dessert tables.", options: cakeOptions(450, 700, 970) }),
  makeProduct({ name: "Biscoff", category: "Classic Cakes", file: "updated_biscoff.jpeg", description: "Caramel biscuit flavor with a warm, creamy finish and a modern bakery feel.", options: cakeOptions(460, 710, 980) }),
  makeProduct({ name: "Cream Cheese", category: "Classic Cakes", file: "updated_cream_cheese.jpeg", description: "Tangy cream cheese flavor balanced with soft sponge and a polished homemade finish.", options: cakeOptions(460, 710, 980) }),
  makeProduct({ name: "Black Forest", category: "Classic Cakes", file: "updated_black_forest.jpeg", description: "A nostalgic chocolate and cherry-inspired classic with celebration-ready styling.", options: cakeOptions(480, 730, 990) }),
  makeProduct({ name: "Ferrero Rocher", category: "Premium Cakes", file: "updated_ferrero_rocher.jpeg", description: "Premium hazelnut chocolate flavor with a rich, elegant finish for special occasions.", options: cakeOptions(650, 850, 1150) }),
  makeProduct({ name: "Biscoff Cheesecake", category: "Premium Cakes", file: "updated_biscoff_bliss.jpeg", description: "Creamy cheesecake texture with Biscoff flavor for premium dessert requests.", options: cakeOptions(650, 900, 1250) }),
  makeProduct({ name: "Nutella Cheesecake", category: "Premium Cakes", file: "updated_nutella_dream.jpeg", description: "A smooth hazelnut chocolate cheesecake made for richer dessert tables.", options: cakeOptions(650, 900, 1250) }),
  makeProduct({ name: "Bueno Cheesecake", category: "Premium Cakes", file: "updated_bueno_delight.jpeg", description: "Creamy cheesecake inspired by hazelnut wafer flavors and soft decoration.", options: cakeOptions(670, 920, 1280) }),
  makeProduct({ name: "Strawberry Cheesecake", category: "Premium Cakes", file: "updated_strawberry_cheesecake.jpeg", description: "A soft strawberry cheesecake-style cake for pretty celebration tables and romantic gifting.", options: cakeOptions(670, 920, 1280) }),
  makeProduct({ name: "Pistachio Cheesecake", category: "Premium Cakes", file: "updated_pistachio_cheesecake.jpeg", description: "A premium pistachio cheesecake-style option with a rich, elegant finish.", options: cakeOptions(700, 950, 1350) }),
  makeProduct({ name: "Brookies", category: "Small Treats", file: "Brookies.jpeg", description: "Cookie-brownie treats with chewy edges, fudgy centers and a fresh-baked finish.", options: [packageOption("3 pieces", "170 kr", 170, 3), packageOption("6 pieces", "320 kr", 320, 6)], quantity: { min: 3, step: 3, defaultValue: 3, unit: "pieces" } }),
  makeProduct({ name: "Brownies", category: "Small Treats", file: "brownies.jpeg", description: "Rich brownie pieces for fika, dessert boxes, office treats and small gatherings.", options: [packageOption("6 pieces", "300 kr", 300, 6)], quantity: { min: 6, step: 6, defaultValue: 6, unit: "pieces" } }),
  makeProduct({ name: "Cookies", category: "Small Treats", file: "cookies.jpeg", description: "Fresh cookies for gifting, coffee breaks, dessert trays and cozy everyday treats.", options: [packageOption("6 pieces", "210 kr", 210, 6)], quantity: { min: 6, step: 6, defaultValue: 6, unit: "pieces" } }),
  makeProduct({ name: "Small Gift Box", category: "Gift Boxes", file: "small gift box.jpeg", description: "A cozy gift box with 1 lunch box cake and 2 cupcakes. Available flavors: Nutella, Vanilla, Dark Chocolate, Biscoff and Strawberry.", options: [packageOption("1 lunch box cake + 2 cupcakes", "400 kr")] }),
  makeProduct({ name: "Medium Gift Box", category: "Gift Boxes", file: "medium gift box.jpeg", description: "A sweet gift box with 1 lunch box cake and 4 cupcakes. Available flavors: Nutella, Vanilla, Dark Chocolate, Biscoff and Strawberry.", options: [packageOption("1 lunch box cake + 4 cupcakes", "500 kr")] }),
  makeProduct({ name: "Large Gift Box", category: "Gift Boxes", file: "large gift box.jpeg", description: "A generous gift box with 1 lunch box cake and 6 cupcakes. Available flavors: Nutella, Vanilla, Dark Chocolate, Biscoff and Strawberry.", options: [packageOption("1 lunch box cake + 6 cupcakes", "620 kr")] }),
  makeProduct({ name: "Small Bouquet", category: "Floral Cupcake Bouquets", file: "small bouquet.jpeg", description: "A floral cupcake bouquet with 7 cupcakes, piped to feel beautiful, delicious and gift ready.", options: [packageOption("7 cupcakes", "600 kr")] }),
  makeProduct({ name: "Medium Bouquet", category: "Floral Cupcake Bouquets", file: "medium bouquet.jpeg", description: "A floral cupcake bouquet with 12 cupcakes for birthdays, thank-you gifts and sweet surprises.", options: [packageOption("12 cupcakes", "850 kr")] }),
  makeProduct({ name: "Large Bouquet", category: "Floral Cupcake Bouquets", file: "large bouquet.jpeg", description: "A floral cupcake bouquet with 18 cupcakes for bigger celebrations and dessert tables.", options: [packageOption("18 cupcakes", "1250 kr")] }),
  makeProduct({ name: "Extra Large Bouquet", category: "Floral Cupcake Bouquets", file: "Extra_Large_Bouquet.jpeg", description: "A premium floral cupcake bouquet with 24 cupcakes, made to feel abundant and memorable.", options: [packageOption("24 cupcakes", "1500-1600 kr")] }),
  makeProduct({ name: "Custom Cake", category: "Customize Cake", file: "customize 1.jpeg", description: "A custom cake service for birthdays, themes, messages, colors and inspiration pictures.", options: [{ label: "Custom design", price: "Price on request" }], requestMode: "custom" })
];

const normalizeText = (value = "") => value.trim().toLowerCase();

const findProductByName = (name = "") => {
  const normalizedName = normalizeText(decodeURIComponent(name));
  return scoopieProducts.find((product) => normalizeText(product.name) === normalizedName);
};

const requestUrlForProduct = (product) => {
  if (!product || product.requestMode === "custom") {
    return `${pagePrefix}contact.html?mode=custom#order`;
  }

  return `${pagePrefix}contact.html?mode=existing&item=${encodeURIComponent(product.name)}#order`;
};

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function renderProductShowcases() {
  document.querySelectorAll("[data-product-showcase]").forEach((container) => {
    const category = container.getAttribute("data-category");
    const limit = Number(container.getAttribute("data-limit"));
    let products = category ? scoopieProducts.filter((product) => product.category === category) : scoopieProducts;
    if (Number.isFinite(limit) && limit > 0) products = products.slice(0, limit);

    container.innerHTML = products.map((product) => `
      <article class="image-product-card reveal is-visible">
        <img src="${imageAsset(product.file)}" alt="${product.name} by Scoopie & Co." loading="lazy" />
        <div>
          <span>${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <strong>${product.priceLabel}</strong>
          <a class="text-link" href="${requestUrlForProduct(product)}" data-transition>Request this item</a>
        </div>
      </article>
    `).join("");
  });
}

renderProductShowcases();

function syncMenuPrices() {
  document.querySelectorAll(".rm-viewdetails").forEach((button) => {
    const product = findProductByName(button.dataset.title || "");
    if (!product) return;

    button.dataset.category = product.category;
    button.dataset.price = product.priceDetail;
    button.dataset.description = product.description;
    button.dataset.thumb = imageAsset(product.file);
    const strong = button.querySelector("strong");
    if (strong) strong.textContent = product.priceLabel;
    const image = button.querySelector("img");
    if (image instanceof HTMLImageElement) {
      image.src = imageAsset(product.file);
      image.alt = "";
    }
  });
}

syncMenuPrices();

if (eventDateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  eventDateInput.min = `${yyyy}-${mm}-${dd}`;
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });
}

if (menuFlyer) {
  const openButtons = menuFlyer.querySelectorAll(".rm-button-open");
  const closeButton = menuFlyer.querySelector(".rm-close");
  const detailButtons = menuFlyer.querySelectorAll(".rm-viewdetails");

  const closeMenuModal = () => {
    menuFlyer.classList.remove("rm-in", "rm-nodelay");
    menuFlyer.querySelector(".rm-modal")?.remove();
    document.querySelector(".menu-detail-modal")?.remove();
  };

  const closeMenu = () => {
    closeMenuModal();
    menuFlyer.classList.remove("rm-open");
    menuFlyer.setAttribute("aria-expanded", "false");
    openButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeMenuModal();
      menuFlyer.classList.add("rm-open");
      menuFlyer.setAttribute("aria-expanded", "true");
      openButtons.forEach((openButton) => openButton.setAttribute("aria-expanded", "true"));
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      menuFlyer.scrollIntoView({ block: "center", behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });

  closeButton?.addEventListener("click", closeMenu);

  detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || button.textContent?.trim() || "Scoopie & Co item";
      const product = findProductByName(title);
      const category = product?.category || button.dataset.category || "Scoopie & Co menu";
      const price = product?.priceDetail || button.dataset.price || "Price on request";
      const thumb = product ? imageAsset(product.file) : button.dataset.thumb || imageAsset("scoopie-logo.jpeg");
      const description = product?.description || button.dataset.description || "Send a request and Scoopie & Co will confirm availability and pricing.";
      const requestUrl = requestUrlForProduct(product);

      closeMenuModal();
      const modal = document.createElement("div");
      modal.className = "rm-modal menu-detail-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", title);
      modal.innerHTML = `
        <button class="rm-close-modal" type="button" aria-label="Close item details"></button>
        <img src="${escapeHtml(thumb)}" alt="${escapeHtml(title)} by Scoopie & Co" />
        <span>${escapeHtml(category)}</span>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <strong>${escapeHtml(price)}</strong>
        <a class="button primary" href="${escapeHtml(requestUrl)}">Place Order Request</a>
      `;
      document.body.appendChild(modal);
      window.requestAnimationFrame(() => {
        modal.classList.add("is-open");
        menuFlyer.classList.add("rm-in", "rm-nodelay");
        modal.querySelector(".rm-close-modal")?.focus();
      });
      modal.querySelector(".rm-close-modal")?.addEventListener("click", closeMenuModal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (menuFlyer.querySelector(".rm-modal") || document.querySelector(".menu-detail-modal")) {
      closeMenuModal();
      return;
    }
    if (menuFlyer.classList.contains("rm-open")) {
      closeMenu();
    }
  });
}

function markFieldValidity(field) {
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) {
    return true;
  }

  const isValid = field.checkValidity();
  field.classList.toggle("field-error", !isValid);
  field.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

if (orderForm) {
  const requestModeRadios = Array.from(orderForm.querySelectorAll('input[name="request_mode"]'));
  const cakeTypeSelect = orderForm.querySelector('select[name="cake_type"]');
  const sizeSelect = orderForm.querySelector('select[name="size_or_quantity"]');
  const quantityInput = orderForm.querySelector('input[name="quantity"]');
  let selectedPriceInput = orderForm.querySelector('input[name="selected_price"]');
  const fileInput = orderForm.querySelector('input[type="file"]');
  const submitButton = orderForm.querySelector(".form-submit");
  const maxUploadBytes = 10 * 1024 * 1024;
  const existingProducts = scoopieProducts.filter((product) => product.requestMode !== "custom");
  const customProduct = findProductByName("Custom Cake");
  const menuItemField = cakeTypeSelect?.closest("label");
  const sizeField = sizeSelect?.closest("label");
  const quantityField = quantityInput?.closest("label");
  const uploadField = fileInput?.closest("label");
  const priceNote = orderForm.querySelector("[data-selected-price-note]");
  const quantityHelp = orderForm.querySelector("[data-quantity-help]");
  const itemPicker = orderForm.querySelector("[data-item-picker]");

  if (!selectedPriceInput) {
    selectedPriceInput = document.createElement("input");
    selectedPriceInput.type = "hidden";
    selectedPriceInput.name = "selected_price";
    orderForm.appendChild(selectedPriceInput);
  }

  const getFields = () => Array.from(orderForm.querySelectorAll("input, select, textarea"));
  const setDisabledState = (field, wrapper, disabled) => {
    if (!field) return;
    field.disabled = disabled;
    if (disabled) {
      field.removeAttribute("required");
      field.classList.remove("field-error");
      field.removeAttribute("aria-invalid");
    }
    wrapper?.classList.toggle("is-disabled-field", disabled);
  };

  const updateItemPickerSelection = () => {
    if (!itemPicker || !(cakeTypeSelect instanceof HTMLSelectElement)) return;
    itemPicker.querySelectorAll("[data-item-option]").forEach((button) => {
      const isSelected = button.dataset.itemOption === cakeTypeSelect.value;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-selected", String(isSelected));
    });
  };

  const getSelectedProduct = () => cakeTypeSelect instanceof HTMLSelectElement ? findProductByName(cakeTypeSelect.value) : null;

  const updateSelectedPrice = () => {
    if (!(sizeSelect instanceof HTMLSelectElement)) return;
    const selected = sizeSelect.selectedOptions[0];
    const product = getSelectedProduct();
    const basePrice = Number(selected?.dataset.amount || 0);
    const packageSize = Number(selected?.dataset.packageSize || 1);
    if (product?.quantity && quantityInput instanceof HTMLInputElement && !quantityInput.disabled && packageSize > 0) {
      quantityInput.min = String(packageSize);
      quantityInput.step = String(packageSize);
      if (Number(quantityInput.value || 0) < packageSize) quantityInput.value = String(packageSize);
      if (quantityHelp) {
        quantityHelp.textContent = `Choose the total ${product.quantity.unit}. The selected package is ${selected.value} for ${selected.dataset.price}.`;
      }
    }
    const quantity = quantityInput instanceof HTMLInputElement && !quantityInput.disabled
      ? Number(quantityInput.value || product?.quantity?.defaultValue || 1)
      : 0;
    let price = selected?.dataset.price || "";

    if (product?.quantity && basePrice > 0 && quantity > 0) {
      const packages = Math.max(1, Math.ceil(quantity / packageSize));
      const total = packages * basePrice;
      price = `${total} kr total (${quantity} ${product.quantity.unit}, ${packages} x ${selected.value})`;
    }

    selectedPriceInput.value = price;
    selectedPriceInput.setAttribute("value", price);
    if (priceNote) {
      priceNote.textContent = price ? `Selected price: ${price}` : "Select a size or package to see the price.";
    }
  };

  const updateQuantityState = (product) => {
    if (!(quantityInput instanceof HTMLInputElement)) return;
    const hasQuantity = Boolean(product?.quantity);
    setDisabledState(quantityInput, quantityField, !hasQuantity);
    quantityInput.required = hasQuantity;

    if (!hasQuantity) {
      quantityInput.value = "1";
      if (quantityHelp) quantityHelp.textContent = "Quantity is available for small treats like cookies, brownies and brookies.";
      return;
    }

    quantityInput.min = String(product.quantity.min);
    quantityInput.step = String(product.quantity.step);
    quantityInput.value = String(product.quantity.defaultValue);
    if (quantityHelp) {
      quantityHelp.textContent = `Choose the total ${product.quantity.unit}. ${product.name} is priced as ${product.options[0].label} for ${product.options[0].price}.`;
    }
  };

  const populateSizeOptions = (product) => {
    if (!(sizeSelect instanceof HTMLSelectElement)) return;

    if (!product) {
      sizeSelect.innerHTML = '<option value="">Select a size or package</option>';
      selectedPriceInput.value = "";
      selectedPriceInput.setAttribute("value", "");
      if (priceNote) priceNote.textContent = "Select a menu item first.";
      return;
    }

    sizeSelect.innerHTML = [
      '<option value="">Select a size or package</option>',
      ...product.options.map((option) => `<option value="${escapeHtml(option.label)}" data-price="${escapeHtml(option.price)}" data-amount="${escapeHtml(option.amount || "")}" data-package-size="${escapeHtml(option.packageSize || 1)}">${escapeHtml(option.label)} - ${escapeHtml(option.price)}</option>`)
    ].join("");

    if (product.options.length === 1) {
      sizeSelect.selectedIndex = 1;
    }

    updateSelectedPrice();
  };

  const updateSelectedProduct = () => {
    if (!(cakeTypeSelect instanceof HTMLSelectElement)) return;
    const product = findProductByName(cakeTypeSelect.value);
    populateSizeOptions(product);
    updateQuantityState(product);
    updateSelectedPrice();
    updateItemPickerSelection();
  };

  const populateCakeOptions = () => {
    if (!(cakeTypeSelect instanceof HTMLSelectElement)) return;
    cakeTypeSelect.innerHTML = [
      '<option value="">Select a Scoopie & Co item</option>',
      ...existingProducts.map((product) => `<option value="${escapeHtml(product.name)}">${escapeHtml(product.name)} (${escapeHtml(product.priceLabel)})</option>`)
    ].join("");
  };

  const renderItemPicker = () => {
    if (!itemPicker) return;
    const categories = [...new Set(existingProducts.map((product) => product.category))];
    itemPicker.innerHTML = categories.map((category) => `
      <div class="item-picker-group">
        <span>${escapeHtml(category)}</span>
        <div>
          ${existingProducts.filter((product) => product.category === category).map((product) => `
            <button type="button" class="item-picker-option" data-item-option="${escapeHtml(product.name)}" role="option" aria-selected="false">
              <img src="${imageAsset(product.file)}" alt="" loading="lazy" />
              <span><b>${escapeHtml(product.name)}</b><small>${escapeHtml(product.priceLabel)}</small></span>
            </button>
          `).join("")}
        </div>
      </div>
    `).join("");

    menuItemField?.classList.add("has-item-picker");

    // Create a toggle button (shown when picker is collapsed)
    let toggleBtn = menuItemField?.querySelector(".item-picker-toggle");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "item-picker-toggle";
      toggleBtn.setAttribute("aria-label", "Change selected item");
      itemPicker.parentNode?.insertBefore(toggleBtn, itemPicker);
    }

    const collapsePickerAfterSelect = (selectedName) => {
      itemPicker.classList.add("is-collapsed");
      if (toggleBtn) {
        toggleBtn.textContent = selectedName ? `Selected: ${selectedName}. Change selection` : "Choose from menu";
        toggleBtn.style.display = "block";
      }
    };

    const expandPicker = () => {
      itemPicker.classList.remove("is-collapsed");
      if (toggleBtn) toggleBtn.style.display = "none";
    };

    toggleBtn.addEventListener("click", expandPicker);

    itemPicker.querySelectorAll("[data-item-option]").forEach((button) => {
      button.addEventListener("click", () => {
        if (cakeTypeSelect instanceof HTMLSelectElement) {
          cakeTypeSelect.value = button.dataset.itemOption || "";
          cakeTypeSelect.classList.remove("field-error");
          cakeTypeSelect.removeAttribute("aria-invalid");
        }
        itemPicker.classList.remove("field-error");
        updateSelectedProduct();
        collapsePickerAfterSelect(button.dataset.itemOption || "");
      });
    });

    updateItemPickerSelection();
  };


  const setRequestMode = (mode) => {
    const isCustom = mode === "custom";
    requestModeRadios.forEach((radio) => {
      radio.checked = radio.value === mode;
    });

    setDisabledState(cakeTypeSelect, menuItemField, isCustom);
    setDisabledState(sizeSelect, sizeField, isCustom);
    setDisabledState(quantityInput, quantityField, true);
    setDisabledState(fileInput, uploadField, !isCustom);
    itemPicker?.classList.toggle("is-disabled", isCustom);

    if (cakeTypeSelect instanceof HTMLSelectElement) cakeTypeSelect.required = !isCustom;
    if (sizeSelect instanceof HTMLSelectElement) sizeSelect.required = !isCustom;
    if (fileInput instanceof HTMLInputElement) fileInput.required = isCustom;

    if (isCustom) {
      if (cakeTypeSelect instanceof HTMLSelectElement) cakeTypeSelect.value = "";
      updateItemPickerSelection();
      if (sizeSelect instanceof HTMLSelectElement) {
        sizeSelect.innerHTML = '<option value="">Custom inspiration upload</option>';
        sizeSelect.value = "";
      }
      selectedPriceInput.value = "Price on request";
      selectedPriceInput.setAttribute("value", "Price on request");
      if (priceNote) priceNote.textContent = "Custom cake price is confirmed after reviewing the uploaded inspiration.";
      return;
    }

    if (fileInput instanceof HTMLInputElement) fileInput.value = "";
    updateSelectedProduct();
  };

  const applyRequestPrefill = () => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode") === "custom" ? "custom" : "existing";
    const itemName = params.get("item") || "";
    populateCakeOptions();
    renderItemPicker();
    setRequestMode(mode);

    const product = findProductByName(itemName);
    if (product && product.requestMode !== "custom" && cakeTypeSelect instanceof HTMLSelectElement) {
      setRequestMode("existing");
      cakeTypeSelect.value = product.name;
      updateSelectedProduct();
    }

    if (window.location.hash === "#order") {
      window.setTimeout(() => orderForm.scrollIntoView({ block: "start", behavior: "smooth" }), 120);
    }
  };

  applyRequestPrefill();

  getFields().forEach((field) => {
    field.addEventListener("input", () => markFieldValidity(field));
    field.addEventListener("blur", () => markFieldValidity(field));
  });

  requestModeRadios.forEach((radio) => {
    radio.addEventListener("change", () => setRequestMode(radio.value));
  });

  cakeTypeSelect?.addEventListener("change", updateSelectedProduct);
  sizeSelect?.addEventListener("change", updateSelectedPrice);
  quantityInput?.addEventListener("input", updateSelectedPrice);

  orderForm.addEventListener("submit", (event) => {
    const fields = getFields();
    const validity = fields.map((field) => markFieldValidity(field));
    const isValid = validity.every(Boolean);
    const uploadBytes = fileInput instanceof HTMLInputElement && !fileInput.disabled
      ? Array.from(fileInput.files || []).reduce((total, file) => total + file.size, 0)
      : 0;

    if (!isValid || uploadBytes > maxUploadBytes) {
      event.preventDefault(); // Stop submission only on error
      const firstInvalid = orderForm.querySelector(".field-error");
      if (uploadBytes > maxUploadBytes && fileInput instanceof HTMLInputElement) {
        fileInput.classList.add("field-error");
        fileInput.setAttribute("aria-invalid", "true");
        fileInput.focus();
        if (successMessage) {
          successMessage.hidden = false;
          successMessage.textContent = "Please keep the uploaded picture under 10MB, then send the request again.";
        }
      } else {
        if (firstInvalid === cakeTypeSelect && itemPicker instanceof HTMLElement) {
          itemPicker.classList.add("field-error");
          itemPicker.focus();
        } else {
          firstInvalid?.focus();
        }
        if (successMessage) successMessage.hidden = true;
      }
      return;
    }

    // If valid, let the browser submit naturally. 
    // We show the sending state right before the page unloads
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.textContent = "Sending your cake request securely...";
    }
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll("a[data-transition]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = link.getAttribute("target");

    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || target === "_blank") {
      return;
    }

    event.preventDefault();
    if (splash) {
      splash.classList.add("is-transitioning");
      window.setTimeout(() => {
        window.location.href = href;
      }, 360);
      return;
    }

    window.location.href = href;
  });
});

function hasCookieConsent() {
  try {
    return localStorage.getItem(cookieConsentKey) === "true" || document.cookie.includes(`${cookieConsentKey}=true`);
  } catch (error) {
    return document.cookie.includes(`${cookieConsentKey}=true`);
  }
}

function hideCookieBanner() {
  if (!cookieBanner) return;
  cookieBanner.hidden = true;
  cookieBanner.classList.add("is-hidden");
  cookieBanner.style.display = "none";
}

function showCookieBanner() {
  if (!cookieBanner) return;
  cookieBanner.hidden = false;
  cookieBanner.classList.remove("is-hidden");
  cookieBanner.style.display = "";
}

if (cookieBanner && cookieAccept) {
  const accepted = hasCookieConsent();
  if (accepted) {
    hideCookieBanner();
  } else {
    showCookieBanner();
  }

  cookieAccept.addEventListener("click", () => {
    try {
      localStorage.setItem(cookieConsentKey, "true");
    } catch (error) {
      // Direct file previews can block storage, so the banner still closes visually.
    }

    document.cookie = `${cookieConsentKey}=true; max-age=31536000; path=/; SameSite=Lax`;
    hideCookieBanner();
  });
}

cookieSettingsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    try {
      localStorage.removeItem("scoopieCookiesAccepted");
      localStorage.removeItem(cookieConsentKey);
    } catch (error) {
      // Local file previews can block storage, but the visual control still works.
    }
    document.cookie = "scoopieCookiesAccepted=; max-age=0; path=/; SameSite=Lax";
    document.cookie = `${cookieConsentKey}=; max-age=0; path=/; SameSite=Lax`;
    showCookieBanner();
  });
});
