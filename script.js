const LISTINGS_STORAGE_KEY = "caesar_user_listings";

function getUserListings() {
  const savedListings = localStorage.getItem(LISTINGS_STORAGE_KEY);
  if (!savedListings) {
    return [];
  }

  const listings = JSON.parse(savedListings);
  if (!Array.isArray(listings) || listings.some((listing) => !listing || typeof listing !== "object" || typeof listing.id !== "string")) {
    throw new Error("Uložené ponuky majú neplatný formát.");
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
        reject(new Error("Fotografiu sa nepodarilo načítať."));
        return;
      }

      resolve(reader.result);
    });
    reader.addEventListener("error", () => {
      reject(new Error("Fotografiu sa nepodarilo načítať."));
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
      showMessage("Vyberte prosím súbor s obrázkom.");
      photoInput.value = "";
      return;
    }

    try {
      const image = document.createElement("img");
      image.src = await readImageAsDataUrl(file);
      image.alt = `Náhľad fotografie: ${file.name}`;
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
        throw new Error("Vyberte prosím súbor s obrázkom.");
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
        description: formData.get("description").trim(),
        image
      };

      saveUserListings([...listings, listing]);
      window.location.assign("profile.html");
    } catch (error) {
      showMessage(error.message || "Produkt sa nepodarilo uložiť. Skúste to znova.");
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

        const imageContainer = document.createElement("div");
        imageContainer.className = "profile-listing-image";
        if (typeof listing.image === "string" && listing.image.startsWith("data:image/")) {
          const image = document.createElement("img");
          image.src = listing.image;
          image.alt = listing.title || "Fotografia produktu";
          imageContainer.append(image);
        } else {
          imageContainer.setAttribute("aria-label", "Predvolený sivý placeholder");
        }

        const info = document.createElement("div");
        info.className = "profile-listing-info";

        const brand = document.createElement("strong");
        brand.textContent = listing.brand || "";
        const title = document.createElement("p");
        title.textContent = listing.title || "";
        const size = document.createElement("p");
        size.textContent = `Veľkosť: ${listing.size || ""}`;
        const price = document.createElement("strong");
        price.textContent = `${listing.price || ""} €`;

        const removeButton = document.createElement("button");
        removeButton.className = "profile-listing-delete";
        removeButton.type = "button";
        removeButton.dataset.deleteListing = listing.id;
        removeButton.textContent = "Odstrániť";
        removeButton.setAttribute("aria-label", `Odstrániť ponuku ${listing.title || ""}`);

        info.append(brand, title, size, price, removeButton);
        card.append(imageContainer, info);
        listingGrid.append(card);
      });

      showStorageMessage("");
    } catch (error) {
      showStorageMessage(error.message || "Uložené ponuky sa nepodarilo načítať.");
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
      showStorageMessage(error.message || "Ponuku sa nepodarilo odstrániť.");
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === LISTINGS_STORAGE_KEY) {
      renderListings();
    }
  });

  renderListings();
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
