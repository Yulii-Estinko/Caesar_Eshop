const LISTINGS_STORAGE_KEY = "caesar_user_listings";
const ACTIVE_PRODUCT_STORAGE_KEY = "active_product";
const extraProducts = [
  { brand: "Rick Owens", title: "Leather Jacket", description: "Black lambskin leather biker jacket with an asymmetric zip front and silver-tone hardware.", price: 520, size: "L", condition: "Used", color: "Black", category: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "Chrome Hearts", title: "Graphic T-Shirt", description: "Black short-sleeve cotton T-shirt with a bold white gothic cross graphic on the front.", price: 420, size: "M", condition: "Like New", color: "Black", category: "Tops", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", fallback: "Balenciaga_tshirt.jpg" },
  { brand: "Raf Simons", title: "Oversized Hoodie", description: "Relaxed-fit heavyweight pullover hoodie with a roomy hood and front kangaroo pocket.", price: 390, size: "XL", condition: "Used", color: "Grey", category: "Sweatshirts", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", fallback: "Amiri_hoodie.jpg" },
  { brand: "Prada", title: "Leather Sneakers", description: "Low-top black leather sneakers with lace-up closure and a clean, minimal profile.", price: 610, size: "L", condition: "Like New", color: "Black", category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", fallback: "mens_shoes.jpg" },
  { brand: "Diesel", title: "Distressed Denim Jeans", description: "Blue straight-leg denim jeans with a faded wash, classic five-pocket construction and distressed detailing.", price: 180, size: "L", condition: "Used", color: "Blue", category: "Jeans", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85", fallback: "mens_jeans.jpg" },
  { brand: "True Religion", title: "Denim Jacket", description: "Blue cotton denim trucker jacket with contrast stitching, button front and chest pockets.", price: 220, size: "L", condition: "Used", color: "Blue", category: "Outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "Carhartt WIP", title: "Canvas Work Jacket", description: "Brown duck-canvas work jacket with a pointed collar, zip closure and utility pockets.", price: 160, size: "M", condition: "Used", color: "Brown", category: "Outerwear", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "Maison Margiela", title: "Replica Sneakers", description: "White low-top leather sneakers with tonal laces, suede detailing and a gum rubber sole.", price: 480, size: "M", condition: "Like New", color: "White", category: "Shoes", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85", fallback: "mens_shoes.jpg" },
  { brand: "Acronym", title: "Technical Shell Jacket", description: "Black lightweight technical shell jacket with a high collar, weather-resistant fabric and utility pockets.", price: 650, size: "L", condition: "Like New", color: "Black", category: "Outerwear", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "Arc'teryx", title: "GORE-TEX Shell Jacket", description: "Blue hooded technical shell jacket with a full-length zip, adjustable cuffs and waterproof construction.", price: 540, size: "M", condition: "Used", color: "Blue", category: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "Vetements", title: "Oversized Logo T-Shirt", description: "Oversized black cotton T-shirt with short sleeves, dropped shoulders and a white logo print.", price: 350, size: "XL", condition: "Used", color: "Black", category: "Tops", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85", fallback: "Balenciaga_tshirt.jpg" },
  { brand: "BAPE", title: "Camo Zip Hoodie", description: "Full-zip cotton hoodie in green camouflage print with a drawstring hood and front pockets.", price: 300, size: "L", condition: "Like New", color: "Green", category: "Sweatshirts", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", fallback: "Amiri_hoodie.jpg" },
  { brand: "Undercover", title: "Printed Long Sleeve T-Shirt", description: "Black cotton long-sleeve T-shirt with a large illustrated graphic printed across the chest.", price: 210, size: "M", condition: "Used", color: "Black", category: "Tops", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", fallback: "Balenciaga_tshirt.jpg" },
  { brand: "Number (N)ine", title: "Distressed Zip Hoodie", description: "Charcoal cotton zip-front hoodie with a washed finish, drawstring hood and front hand pockets.", price: 440, size: "L", condition: "Used", color: "Charcoal", category: "Sweatshirts", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", fallback: "Amiri_hoodie.jpg" },
  { brand: "Saint Laurent", title: "Suede Chelsea Boots", description: "Black suede ankle boots with elastic side gores, a rounded toe and a low stacked heel.", price: 590, size: "XL", condition: "Like New", color: "Black", category: "Shoes", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=85", fallback: "mens_shoes.jpg" },
  { brand: "Our Legacy", title: "Cotton Overshirt", description: "Olive green cotton button-front overshirt with a pointed collar and two chest pockets.", price: 240, size: "M", condition: "Used", color: "Olive", category: "Shirts", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", fallback: "Loro_Piana_shirt.jpg" },
  { brand: "Issey Miyake", title: "Pleated Trousers", description: "Black relaxed-fit trousers with a straight leg, elasticated waist and fine pleated texture.", price: 460, size: "M", condition: "Like New", color: "Black", category: "Trousers", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85", fallback: "mens_jeans.jpg" },
  { brand: "Balenciaga", title: "Leather City Bag", description: "Black soft leather shoulder bag with rounded handles, zip closure and silver-tone hardware.", price: 630, size: "L", condition: "Used", color: "Black", category: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", fallback: "GGL_Bag.jpg" },
  { brand: "Comme des Garçons", title: "Striped Button-Up Shirt", description: "Blue and white striped cotton button-up shirt with a pointed collar and long sleeves.", price: 190, size: "S", condition: "Used", color: "Blue", category: "Shirts", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", fallback: "Loro_Piana_shirt.jpg" },
  { brand: "Stone Island", title: "Cargo Shorts", description: "Black cotton cargo shorts with side flap pockets, belt loops and a straight hem.", price: 210, size: "L", condition: "Like New", color: "Black", category: "Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85", fallback: "Stone_island_shorts.jpg" },
  { brand: "Amiri", title: "Bandana Print Sneakers", description: "Low-top canvas sneakers with a black bandana-print upper, lace-up front and rubber sole.", price: 410, size: "L", condition: "Used", color: "Black", category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", fallback: "mens_shoes.jpg" },
  { brand: "Giorgio Armani", title: "Wool Blazer", description: "Dark navy single-breasted wool blazer with notched lapels, two-button fastening and flap pockets.", price: 280, size: "L", condition: "Used", color: "Navy", category: "Tailoring", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", fallback: "mens_jacket.jpg" },
  { brand: "The North Face", title: "Down Puffer Jacket", description: "Black quilted down puffer jacket with a stand collar, full zip closure and insulated baffles.", price: 260, size: "XL", condition: "Like New", color: "Black", category: "Outerwear", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85", fallback: "Burberry_puffer_jacket.jpg" },
  { brand: "Levi's", title: "501 Straight Jeans", description: "Blue classic straight-leg denim jeans with a button fly, five-pocket styling and a faded wash.", price: 95, size: "XL", condition: "Used", color: "Blue", category: "Jeans", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85", fallback: "mens_jeans.jpg" }
];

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

  const filterProducts = (query) => {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleCount = 0;

    document.querySelectorAll(".product-card").forEach((card) => {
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

function initLoadMore() {
  const grid = document.querySelector("#daily-picks-grid");
  const button = document.querySelector(".load-more-button");
  if (!grid || !button) {
    return;
  }

  const remainingProducts = [...extraProducts];
  const renderProduct = (product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.name = product.title;
    card.dataset.productData = JSON.stringify({
      brand: product.brand,
      title: product.title,
      description: product.description,
      price: String(product.price),
      currency: "$",
      size: product.size,
      condition: product.condition,
      color: product.color,
      category: product.category,
      image: product.image,
      fallback: product.fallback
    });

    const imageLink = document.createElement("a");
    imageLink.className = "product-image";
    imageLink.href = "#";
    imageLink.setAttribute("aria-label", `${product.brand} ${product.title}`);

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = `${product.color} ${product.title}`;
    image.onerror = () => {
      image.onerror = null;
      image.src = product.fallback;
    };
    imageLink.append(image);

    const info = document.createElement("div");
    info.className = "daily-pick-info";
    const brand = document.createElement("strong");
    brand.textContent = product.brand;
    const title = document.createElement("p");
    title.textContent = product.title;
    const price = document.createElement("strong");
    price.textContent = `$${product.price}`;
    info.append(brand, title, price);
    card.append(imageLink, info);
    grid.append(card);
  };

  button.addEventListener("click", () => {
    for (let index = remainingProducts.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [remainingProducts[index], remainingProducts[randomIndex]] = [remainingProducts[randomIndex], remainingProducts[index]];
    }

    const batch = remainingProducts.splice(0, 12);
    batch.forEach(renderProduct);
    if (remainingProducts.length === 0) {
      button.textContent = "NO MORE ITEMS";
      button.disabled = true;
    }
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
  if (typeof product.fallback === "string" && product.fallback) {
    mainImage.onerror = () => {
      mainImage.onerror = null;
      mainImage.src = product.fallback;
    };
  }
  detail.querySelector(".product-image-placeholder").hidden = Boolean(image);
  detail.querySelectorAll(".product-thumbnail img").forEach((thumbnail) => {
    thumbnail.src = image;
    thumbnail.alt = `${product.title || "Product"} photo`;
    if (typeof product.fallback === "string" && product.fallback) {
      thumbnail.onerror = () => {
        thumbnail.onerror = null;
        thumbnail.src = product.fallback;
      };
    }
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
initLoadMore();
initSellForm();
initProfile();
initProfileTabs();
initProductNavigation();
initProductDetail();
