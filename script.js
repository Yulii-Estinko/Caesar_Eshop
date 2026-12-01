const LISTINGS_STORAGE_KEY = "caesar_user_listings";
const ACTIVE_PRODUCT_STORAGE_KEY = "active_product";

function getProductFromCard(card) {
  const savedProduct = card.dataset.productData;
  if (savedProduct) {
    return JSON.parse(savedProduct);
  }

  const image = card.querySelector(".product-image img");
  const info = card.querySelector(".daily-pick-info");
  const brand = info?.querySelector("strong:first-child")?.textContent.trim() || "";
  const title = info?.querySelector("p")?.textContent.trim() || card.dataset.name || "";
  const price = info?.querySelector("strong:last-child")?.textContent.trim() || "";
  const gridId = card.closest(".product-grid")?.id || "";
  const category = gridId === "menswear-grid" ? "Menswear" : gridId === "womenswear-grid" ? "Womenswear" : "Clothing";

  return {
    brand,
    title,
    price: price.replace(/^[^\d]*/, ""),
    currency: price.match(/^[^\d]*/)?.[0] || "$",
    category,
    size: "",
    condition: "",
    color: "",
    description: "",
    image: image?.src || ""
  };
}

function initProductNavigation() {
  document.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card, .profile-listing-card");
    if (!card || event.target.closest(".profile-listing-delete")) {
      return;
    }

    event.preventDefault();
    try {
      const product = getProductFromCard(card);
      localStorage.setItem(ACTIVE_PRODUCT_STORAGE_KEY, JSON.stringify(product));
      window.location.assign("product.html");
    } catch (error) {
      console.error("Could not open this product.", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    const card = event.target.closest(".profile-listing-card");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      card.click();
    }
  });
}

function getUserListings() {
  const savedListings = localStorage.getItem(LISTINGS_STORAGE_KEY);
  if (!savedListings) {
    return [];
  }

  const listings = JSON.parse(savedListings);
  if (!Array.isArray(listings) || listings.some((listing) => !listing || typeof listing !== "object" || typeof listing.id !== "string")) {
    throw new Error("Saved listings have an invalid format.");
  }

  return listings;
}

function saveUserListings(listings) {
  localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(listings));
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Could not load the photo."));
        return;
      }

      resolve(reader.result);
    });
    reader.addEventListener("error", () => {
      reject(new Error("Could not load the photo."));
    });
    reader.readAsDataURL(file);
  });
}

function initSearch() {
  const searchForm = document.querySelector("#search-form");
  const searchInput = document.querySelector("#search-input");
  const noResults = document.querySelector("#no-results");
  if (!searchForm || !searchInput || !noResults) {
    return;
  }

  const productCards = [...document.querySelectorAll(".product-card")];
  const filterProducts = (query) => {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      const description = card.textContent.toLowerCase();
      const matches = !normalizedQuery || name.includes(normalizedQuery) || description.includes(normalizedQuery);

      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    noResults.hidden = visibleCount !== 0;
  };

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProducts(searchInput.value);
  });

  searchInput.addEventListener("input", () => {
    filterProducts(searchInput.value);
  });

  document.querySelectorAll(".header-actions button").forEach((button) => {
    button.addEventListener("click", () => button.blur());
  });
}

function initSellForm() {
  const form = document.querySelector("#sell-form");
  if (!form) {
    return;
  }

  const photoInput = document.querySelector("#photos");
  const photoPreviews = document.querySelector("#photo-previews");
  const message = document.querySelector("#sell-message");
  const submitButton = form.querySelector('button[type="submit"]');

  const showMessage = (text) => {
    message.textContent = text;
    message.hidden = !text;
  };

  photoInput.addEventListener("change", async () => {
    photoPreviews.replaceChildren();
    showMessage("");
    const [file] = photoInput.files;
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      showMessage("Please select an image file.");
      photoInput.value = "";
      return;
    }

    try {
      const image = document.createElement("img");
      image.src = await readImageAsDataUrl(file);
      image.alt = `Photo preview: ${file.name}`;
      photoPreviews.append(image);
    } catch (error) {
      showMessage(error.message);
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("");
    submitButton.disabled = true;

    try {
      const formData = new FormData(form);
      const [photo] = photoInput.files;
      if (photo && !photo.type.startsWith("image/")) {
        throw new Error("Please select an image file.");
      }

      const image = photo ? await readImageAsDataUrl(photo) : "";
      const listings = getUserListings();
      const listing = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        brand: formData.get("brand").trim(),
        title: formData.get("title").trim(),
        category: formData.get("category"),
        size: formData.get("size").trim(),
        condition: formData.get("condition"),
        color: formData.get("color").trim(),
        price: formData.get("price"),
        currency: "€",
        description: formData.get("description").trim(),
        image
      };

      saveUserListings([...listings, listing]);
      window.location.assign("profile.html");
    } catch (error) {
      showMessage(error.message || "Could not save the product. Please try again.");
    } finally {
      submitButton.disabled = false;
    }
  });
}

function initProfile() {
  const listingGrid = document.querySelector("#profile-listing-grid");
  const emptyState = document.querySelector("#profile-empty-state");
  const sellingPanel = document.querySelector("#panel-selling");
  if (!listingGrid || !emptyState || !sellingPanel) {
    return;
  }

  const storageMessage = document.querySelector("#profile-storage-message");
  const showStorageMessage = (text) => {
    storageMessage.textContent = text;
    storageMessage.hidden = !text;
  };

  const renderListings = () => {
    try {
      const listings = getUserListings();
      listingGrid.replaceChildren();
      emptyState.hidden = listings.length > 0;
      listingGrid.hidden = listings.length === 0;
      sellingPanel.classList.toggle("has-listings", listings.length > 0);

      listings.forEach((listing) => {
        const card = document.createElement("article");
        card.className = "profile-listing-card";
        card.tabIndex = 0;
        card.setAttribute("role", "link");
        card.setAttribute("aria-label", `View ${listing.brand || ""} ${listing.title || "product"}`.trim());
        card.dataset.productData = JSON.stringify(listing);

        const imageContainer = document.createElement("div");
        imageContainer.className = "profile-listing-image";
        if (typeof listing.image === "string" && listing.image.startsWith("data:image/")) {
          const image = document.createElement("img");
          image.src = listing.image;
          image.alt = listing.title || "Product photo";
          imageContainer.append(image);
        } else {
          imageContainer.setAttribute("aria-label", "Default gray placeholder");
        }

        const info = document.createElement("div");
        info.className = "profile-listing-info";

        const brand = document.createElement("strong");
        brand.textContent = listing.brand || "";
        const title = document.createElement("p");
        title.textContent = listing.title || "";
        const size = document.createElement("p");
        size.textContent = `Size: ${listing.size || ""}`;
        const price = document.createElement("strong");
        price.textContent = `${listing.price || ""} €`;

        const removeButton = document.createElement("button");
        removeButton.className = "profile-listing-delete";
        removeButton.type = "button";
        removeButton.dataset.deleteListing = listing.id;
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove listing ${listing.title || ""}`);

        info.append(brand, title, size, price, removeButton);
        card.append(imageContainer, info);
        listingGrid.append(card);
      });

      showStorageMessage("");
    } catch (error) {
      showStorageMessage(error.message || "Could not load saved listings.");
    }
  };

  listingGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-listing]");
    if (!button) {
      return;
    }

    try {
      const remainingListings = getUserListings().filter((listing) => listing.id !== button.dataset.deleteListing);
      saveUserListings(remainingListings);
      renderListings();
    } catch (error) {
      showStorageMessage(error.message || "Could not remove the listing.");
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === LISTINGS_STORAGE_KEY) {
      renderListings();
    }
  });

  renderListings();
}

function initProductDetail() {
  const detail = document.querySelector("#product-detail");
  if (!detail) {
    return;
  }

  const product = (() => {
    try {
      const savedProduct = localStorage.getItem(ACTIVE_PRODUCT_STORAGE_KEY);
      return savedProduct ? JSON.parse(savedProduct) : null;
    } catch (error) {
      console.error("Could not load the selected product.", error);
      return null;
    }
  })();

  if (!product || typeof product !== "object") {
    detail.hidden = true;
    document.querySelector("#product-unavailable").hidden = false;
    return;
  }

  const setText = (selector, value, fallback = "Not specified") => {
    const element = detail.querySelector(selector);
    element.textContent = typeof value === "string" && value.trim() ? value : fallback;
  };
  const image = typeof product.image === "string" ? product.image : "";
  const priceValue = String(product.price ?? "").trim();
  const formattedPrice = priceValue ? `${product.currency || "$"}${priceValue}` : "";
  const numericPrice = Number.parseFloat(String(product.price || "").replace(/[^\d.]/g, ""));
  const originalPrice = Number.isFinite(numericPrice) && numericPrice > 0
    ? `${product.currency || "$"}${(numericPrice * 1.25).toFixed(2).replace(/\.00$/, "")}`
    : "";

  setText("#product-brand", product.brand, "Designer");
  setText("#product-title", product.title, "Untitled item");
  setText("#product-size", product.size);
  setText("#product-condition", product.condition);
  setText("#product-category", product.category);
  setText("#product-color", product.color);
  setText("#product-description", product.description, `A pre-owned ${product.brand || "designer"} ${product.title || "item"}.`);
  setText("#product-price", formattedPrice, "Price unavailable");

  const originalPriceElement = detail.querySelector("#product-original-price");
  originalPriceElement.textContent = originalPrice;
  originalPriceElement.hidden = !originalPrice;

  const mainImage = detail.querySelector("#product-main-image");
  mainImage.src = image;
  mainImage.alt = `${product.brand || ""} ${product.title || "Product photo"}`.trim();
  mainImage.hidden = !image;
  detail.querySelector(".product-image-placeholder").hidden = Boolean(image);
  detail.querySelectorAll(".product-thumbnail img").forEach((thumbnail) => {
    thumbnail.src = image;
    thumbnail.alt = `${product.title || "Product"} photo`;
  });

  const thumbnailButtons = detail.querySelectorAll(".product-thumbnail");
  thumbnailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      thumbnailButtons.forEach((thumbnail) => thumbnail.setAttribute("aria-pressed", String(thumbnail === button)));
      mainImage.src = button.querySelector("img").src;
    });
  });
}

function initProfileTabs() {
  const profileTabs = document.querySelectorAll(".profile-tabs button");
  const profilePanels = document.querySelectorAll(".profile-panel");
  profileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedPanel = `panel-${tab.dataset.panel}`;
      profileTabs.forEach((item) => item.setAttribute("aria-pressed", String(item === tab)));
      profilePanels.forEach((panel) => {
        panel.hidden = panel.id !== selectedPanel;
      });
    });
  });
}

initSearch();
initSellForm();
initProfile();
initProfileTabs();
initProductNavigation();
initProductDetail();
