const LISTINGS_STORAGE_KEY = "caesar_user_listings";
const ACTIVE_PRODUCT_STORAGE_KEY = "active_product";
const originalDailyProducts = [
  { brand: "Salvatore Ferragamo", title: "Fur boots", description: "Brown leather ankle boots with a plush fur lining and a rounded toe.", price: "130", size: "39", condition: "Used", color: "Brown", category: "Footwear", gender: "womenswear", cat: "footwear", image: "Salvatore_Ferragamo_boots.jpg" },
  { brand: "Stone Island", title: "Cargo shorts", description: "Black cotton cargo shorts with a relaxed fit and utility pockets.", price: "140", size: "M", condition: "Used", color: "Black", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "Stone_island_shorts.jpg" },
  { brand: "A.S.98", title: "Camo boots", description: "Brown leather lace-up boots with a camouflage finish and rugged sole.", price: "175", size: "42", condition: "Used", color: "Brown", category: "Footwear", gender: "menswear", cat: "footwear", image: "A.S.98_boots.jpg" },
  { brand: "Amiri", title: "Shotgun hoodie", description: "Black graphic pullover hoodie with a drawstring hood and kangaroo pocket.", price: "200", size: "L", condition: "Used", color: "Black", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "Amiri_hoodie.jpg" },
  { brand: "Billabong", title: "Vintage hoodie", description: "Vintage cotton pullover hoodie with a relaxed fit and front kangaroo pocket.", price: "70", size: "L", condition: "Used", color: "Blue", category: "Hoodies", gender: "unisex", cat: "hoodies", image: "Billabong_hoodie.jpg" },
  { brand: "Christian Louboutin", title: "Heels", description: "Black leather pointed-toe high heels with a slim heel and elegant silhouette.", price: "135", size: "39", condition: "Used", color: "Black", category: "Footwear", gender: "womenswear", cat: "footwear", image: "Christian_heels.jpg" },
  { brand: "Marithe & Francois Girbaud", title: "Skirt", description: "Dark denim skirt with a classic five-pocket design and straight silhouette.", price: "100", size: "S", condition: "Used", color: "Blue", category: "Bottoms", gender: "womenswear", cat: "bottoms", image: "Marithe&Francois_Girbaud.jpg" },
  { brand: "Dior", title: "Hoodie", description: "Dark zip-front hoodie with a drawstring hood, ribbed cuffs and front pockets.", price: "125", size: "M", condition: "Used", color: "Black", category: "Hoodies", gender: "unisex", cat: "hoodies", image: "Dior_ziphoodie.jpg" },
  { brand: "GGL", title: "Y2K bag", description: "Compact shoulder bag with a zip closure and a distinctive Y2K silhouette.", price: "95", size: "OS", condition: "Used", color: "Black", category: "Bags", gender: "womenswear", cat: "bags", image: "GGL_Bag.jpg" },
  { brand: "Balenciaga", title: "T-shirt", description: "Black short-sleeve cotton T-shirt with a relaxed, oversized fit.", price: "140", size: "L", condition: "Used", color: "Black", category: "Tops", gender: "unisex", cat: "t-shirts", image: "Balenciaga_tshirt.jpg" },
  { brand: "Burberry", title: "Puffer jacket", description: "Black quilted puffer jacket with a high collar, zip fastening and insulated padding.", price: "180", size: "M", condition: "Used", color: "Black", category: "Outerwear", gender: "unisex", cat: "outerwear", image: "Burberry_puffer_jacket.jpg" },
  { brand: "Loro Piana", title: "Silk shirt", description: "Lightweight silk button-up shirt with a pointed collar and long sleeves.", price: "120", size: "M", condition: "Used", color: "Blue", category: "Tops", gender: "menswear", cat: "t-shirts", image: "Loro_Piana_shirt.jpg" }
];
const extraProducts = [
  { brand: "AAPE by A Bathing Ape", title: "Logo Zip Sweater", description: "Black zip-front cotton sweater with a bold AAPE logo, ribbed cuffs and hem.", price: "130", size: "L", condition: "Used", color: "Black", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "Aape.png", fallback: "mens_hoodies.webp" },
  { brand: "Billabong", title: "Vintage Red Hoodie", description: "Red vintage pullover hoodie with a relaxed fit, drawstring hood and front kangaroo pocket.", price: "65", size: "L", condition: "Used", color: "Red", category: "Hoodies", gender: "unisex", cat: "hoodies", image: "Billabong.png", fallback: "Billabong_hoodie.jpg" },
  { brand: "Billabong", title: "Surf Boardshorts", description: "Black Billabong surf boardshorts with a lightweight quick-dry finish and comfortable elastic waist.", price: "45", size: "M", condition: "Used", color: "Black", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "Billabong_shorts.png", fallback: "Stone_island_shorts.jpg" },
  { brand: "Burberry", title: "Glossy Down Puffer Jacket", description: "Black glossy quilted down puffer jacket with a high collar, full zip closure and insulated construction.", price: "290", size: "M", condition: "Used", color: "Black", category: "Outerwear", gender: "unisex", cat: "outerwear", image: "Burberry.png", fallback: "Burberry_puffer_jacket.jpg" },
  { brand: "Chrome Hearts", title: "Sleeve Cross Print Hoodie", description: "White pullover hoodie featuring gothic cross graphics printed along the sleeves and a drawstring hood.", price: "580", size: "L", condition: "Used", color: "White", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "Chrome_Hearts.png", fallback: "Amiri_hoodie.jpg" },
  { brand: "Gaudi", title: "Beige Leather Boots", description: "Beige leather ankle boots with a rounded toe, side zip fastening and a low block heel.", price: "145", size: "40", condition: "Used", color: "White", category: "Footwear", gender: "womenswear", cat: "footwear", image: "Gaudi.png", fallback: "mens_shoes.jpg" },
  { brand: "Golden Goose", title: "Francy High-Top Sneakers", description: "White leather Francy high-top sneakers with lace-up fronts, ankle straps and a worn-in finish.", price: "240", size: "42", condition: "Used", color: "White", category: "Footwear", gender: "unisex", cat: "footwear", image: "Golden Goose.png", fallback: "mens_shoes.jpg" },
  { brand: "Gucci", title: "Vintage Square Watch", description: "Vintage Gucci square wristwatch with a grey-toned face, metal case and classic bracelet strap.", price: "320", size: "OS", condition: "Used", color: "Grey", category: "Accessories", gender: "unisex", cat: "accessories", image: "Gucci.png", fallback: "mens_accessories.jpg" },
  { brand: "Louis Vuitton", title: "Monogram Crossbody Bag", description: "Brown Louis Vuitton monogram canvas crossbody bag with a long shoulder strap and zip closure.", price: "490", size: "OS", condition: "Used", color: "Brown", category: "Bags", gender: "womenswear", cat: "bags", image: "Louis Vuitton.png", fallback: "GGL_Bag.jpg" },
  { brand: "Saint Laurent", title: "Patent Leather Heeled Boots", description: "Black patent leather ankle boots with a pointed toe, side zip fastening and a high heel.", price: "380", size: "39", condition: "Used", color: "Black", category: "Footwear", gender: "womenswear", cat: "footwear", image: "Saint Laurent.png", fallback: "womens_sneakers.jpg" },
  { brand: "Stone Island", title: "Garment Dyed Zip Hoodie", description: "Grey garment-dyed cotton zip hoodie with a stand collar, full-length zip and ribbed trims.", price: "230", size: "L", condition: "Used", color: "Grey", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "Stone Island.png", fallback: "mens_hoodies.webp" },
  { brand: "The North Face", title: "1996 Retro Nuptse Camo Jacket", description: "Green camouflage 1996 Retro Nuptse down jacket with a packable hood, baffle quilting and front zip.", price: "210", size: "M", condition: "Used", color: "Green", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "The Nroth Face.png", fallback: "Burberry_puffer_jacket.jpg" }
];
const allDailyProducts = [...originalDailyProducts, ...extraProducts];
const categoryOnlyProducts = [
  { brand: "BAPE", title: "Full Zip Shark Camo Hoodie", description: "Iconic BAPE full zip hoodie in white camo with signature shark face graphic on hood.", price: "340", size: "L", condition: "Used", color: "White", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "Bape.png" },
  { brand: "Celine", title: "Hooded Logo Sweatshirt", description: "Celine navy blue hoodie with embroidered lettering logo on the hood.", price: "290", size: "M", condition: "Used", color: "Blue", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "celine.png" },
  { brand: "Issey Miyake", title: "Archive Crewneck Sweatshirt", description: "Issey Miyake minimalist beige sweatshirt with subtle chest typography.", price: "220", size: "L", condition: "Used", color: "Beige", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "IsseyMiyake.png" },
  { brand: "Off-White", title: "Purple Diagonal Arrows Hoodie", description: "Off-White vibrant purple hoodie with signature diagonal arrow graphics on sleeves and back.", price: "310", size: "M", condition: "Used", color: "Purple", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "offwhite.png" },
  { brand: "Polo Ralph Lauren", title: "Vintage Bear Fleece Sweatshirt", description: "Classic navy blue Polo Ralph Lauren sweatshirt featuring the iconic Polo Bear graphic.", price: "160", size: "L", condition: "Used", color: "Navy", category: "Hoodies", gender: "menswear", cat: "hoodies", image: "PoloRalphLauren.png" },
  { brand: "AllSaints", title: "Conroy Leather Biker Jacket", description: "Classic AllSaints black leather biker jacket with asymmetric zip and metal hardware.", price: "380", size: "M", condition: "Used", color: "Black", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "allsaints.png" },
  { brand: "Arc'teryx", title: "Beta LT GORE-TEX Shell Jacket", description: "Waterproof and windproof Arc'teryx technical shell jacket for outdoor adventures.", price: "450", size: "L", condition: "Used", color: "Black", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "arcteryxjacket.png" },
  { brand: "Barbour", title: "Bedale Waxed Cotton Jacket", description: "Traditional Barbour olive green waxed jacket with corduroy collar and tartan lining.", price: "290", size: "L", condition: "Used", color: "Green", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "barbour.png" },
  { brand: "Canada Goose", title: "Expedition Down Parka", description: "Heavy-duty Canada Goose winter parka with genuine coyote fur ruff hood.", price: "750", size: "L", condition: "Used", color: "Green", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "canadagoosepuffer.png" },
  { brand: "Carhartt WIP", title: "Active Duck Canvas Hooded Jacket", description: "Rugged grey Carhartt duck canvas jacket with thermal lining and front pockets.", price: "195", size: "XL", condition: "Used", color: "Grey", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "Carharttactive.png" },
  { brand: "Dolce & Gabbana", title: "Vintage Distressed Leather Jacket", description: "Luxury D&G brown distressed leather jacket with vintage wash and tailored fit.", price: "520", size: "M", condition: "Used", color: "Brown", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "Dolce&gabbana leather.png" },
  { brand: "Harley-Davidson", title: "Flame Racing Leather Jacket", description: "Heavy leather Harley-Davidson racing jacket with orange flame graphics and patches.", price: "410", size: "L", condition: "Used", color: "Black", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "harleydavidsonleather.png" },
  { brand: "Pelle Pelle", title: "Marc Buchanan Embroidered Varsity Leather", description: "Rare vintage Pelle Pelle orange leather statement jacket with intricate embroidery.", price: "680", size: "XL", condition: "Used", color: "Orange", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "PellePelleleather.png" },
  { brand: "True Religion", title: "Fur Trimmed Puffer Jacket", description: "True Religion black puffer jacket featuring faux fur hood trim and signature branding.", price: "340", size: "M", condition: "Used", color: "Black", category: "Outerwear", gender: "menswear", cat: "outerwear", image: "Truereligonpuffer.png" },
  { brand: "Acne Studios", title: "1981M Trompe L'oeil Print Jeans", description: "Acne Studios loose fit vintage wash denim with signature trompe l'oeil print.", price: "360", size: "32", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "acnestudiosjeans.png" },
  { brand: "Crown Holder", title: "Embroidered Pocket Vintage Jeans", description: "Y2K style dark striped denim with heavy embroidered back pockets.", price: "130", size: "34", condition: "Used", color: "Black", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "crownholder.png" },
  { brand: "Diesel", title: "Bootcut Distressed Blue Jeans", description: "Classic Italian Diesel faded blue bootcut denim with subtle distressing.", price: "140", size: "31", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "dieseljeans.png" },
  { brand: "Dolce & Gabbana", title: "Metal Plaque Straight Leg Jeans", description: "Archive Dolce & Gabbana dark wash jeans featuring signature logo hardware on back pocket.", price: "210", size: "32", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "dolce&gabbanajeans.png" },
  { brand: "Edwin", title: "Leather Flap Pocket Selvedge Denim", description: "Japanese Edwin denim with contrasting brown suede/leather back pocket flaps.", price: "125", size: "33", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "edwinjeans.png" },
  { brand: "JNCO", title: "Vintage Camo Cargo Jorts", description: "Rare vintage JNCO wide-leg camouflage cargo shorts with embroidered branding.", price: "165", size: "34", condition: "Used", color: "Green", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "jncoshorts.png" },
  { brand: "Kapital", title: "Boro Sashiko Distressed Denim", description: "Japanese Kapital artisanal distressed jeans with intricate sashiko stitching details.", price: "490", size: "32", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "kapitaljeans.png" },
  { brand: "Kikwear", title: "90s Rave Ultra Wide-Leg Jeans", description: "Authentic 90s Kikwear wide-leg rave denim in dark indigo wash.", price: "185", size: "33", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "kikwear.png" },
  { brand: "Saint Laurent", title: "D02 Ripped Knee Skinny Jeans", description: "Hedi Slimane era Saint Laurent Paris distressed knee light wash jeans.", price: "270", size: "30", condition: "Used", color: "Blue", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "saintlaurenjeans.png" },
  { brand: "True Religion", title: "Ricky Super T Camo Flap Jeans", description: "True Religion Ricky straight fit jeans in woodland camo with signature flap pockets.", price: "155", size: "32", condition: "Used", color: "Green", category: "Bottoms", gender: "menswear", cat: "bottoms", image: "truereligionjeans.png" },
  { brand: "Acne Studios", title: "Logo Stamp White T-Shirt", description: "Clean white cotton t-shirt with minimalist center chest Acne Studios logo.", price: "145", size: "L", condition: "Used", color: "White", category: "Tops", gender: "menswear", cat: "t-shirts", image: "AcneStudiotshirt.png" },
  { brand: "BAPE", title: "Multicolor Camo Ape Head Tee", description: "Classic black BAPE t-shirt featuring colorful camo circular Ape Head graphic.", price: "110", size: "L", condition: "Used", color: "Black", category: "Tops", gender: "menswear", cat: "t-shirts", image: "bapetshirt.png" },
  { brand: "FTP", title: "Gold Logo Black T-Shirt", description: "Rare FTP black tee with metallic gold chest logo print.", price: "75", size: "XL", condition: "Used", color: "Black", category: "Tops", gender: "menswear", cat: "t-shirts", image: "FtpTshirt.png" },
  { brand: "Maison Margiela", title: "Archive Numbers Print Oversized Tee", description: "Cream oversized Maison Margiela t-shirt with signature calendar numbers graphic.", price: "210", size: "L", condition: "Used", color: "White", category: "Tops", gender: "menswear", cat: "t-shirts", image: "Maisonmargielatshirt.png" },
  { brand: "Number (N)ine", title: "Double Skull Graphic T-Shirt", description: "Archive Number (N)ine black tee with iconic double skull chest print.", price: "195", size: "M", condition: "Used", color: "Black", category: "Tops", gender: "menswear", cat: "t-shirts", image: "number(N)ine.png" },
  { brand: "Raf Simons", title: "Contrast Collar Green Polo Shirt", description: "Raf Simons emerald green polo shirt with black contrast collar and logo patch.", price: "240", size: "M", condition: "Used", color: "Green", category: "Tops", gender: "menswear", cat: "t-shirts", image: "rafsimonstshirt.png" },
  { brand: "Rick Owens", title: "DRKSHDW Double Layer Longsleeve", description: "Rick Owens DRKSHDW washed charcoal grey layered longsleeve t-shirt.", price: "260", size: "L", condition: "Used", color: "Grey", category: "Tops", gender: "menswear", cat: "t-shirts", image: "RickOwens t shirt.png" },
  { brand: "Supreme", title: "Striped Rugby Polo Longsleeve", description: "Supreme pink and yellow striped rugby longsleeve polo with chest logo.", price: "135", size: "L", condition: "Used", color: "Pink", category: "Tops", gender: "menswear", cat: "t-shirts", image: "supremelongsleeve.png" },
  { brand: "Supreme", title: "Portrait Graphic Heather Grey Tee", description: "Supreme heather grey t-shirt with dark portrait graphic print on front.", price: "85", size: "M", condition: "Used", color: "Grey", category: "Tops", gender: "menswear", cat: "t-shirts", image: "supremetshirt.png" },
  { brand: "Vetements", title: "Neon Yellow Logo Print T-Shirt", description: "Oversized Vetements neon yellow t-shirt with classic chest branding.", price: "280", size: "L", condition: "Used", color: "Yellow", category: "Tops", gender: "menswear", cat: "t-shirts", image: "Vetementstshirt.png" }
];
const categoryProducts = [...allDailyProducts, ...categoryOnlyProducts];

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
    if (!card || event.target.closest(".profile-listing-delete") || event.target.closest('a[href^="category.html"]')) {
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

  const searchResultsGrid = document.querySelector("#search-results-grid");
  const catalogSections = document.querySelectorAll(".catalog-section");
  const normalizeSearchText = (value) => String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
  const getInitials = (value) => String(value || "")
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.map((word) => word[0])
    .join("") || "";
  const matchesProduct = (product, query) => {
    const queryTerms = query.trim().split(/\s+/).map(normalizeSearchText).filter(Boolean);
    const searchableFields = [
      product.brand,
      product.title,
      product.description,
      product.category,
      product.subcategory,
      product.subcat,
      product.cat,
      product.type
    ];
    const searchableText = normalizeSearchText(searchableFields.join(" "));
    const initials = normalizeSearchText(`${getInitials(product.brand)} ${getInitials(product.title)}`);

    return queryTerms.every((term) => searchableText.includes(term) || initials.includes(term));
  };

  const filterProducts = (query) => {
    const normalizedQuery = query.trim();

    if (searchResultsGrid) {
      const isSearching = normalizedQuery.length > 0;
      catalogSections.forEach((section) => {
        section.style.display = isSearching ? "none" : "";
      });

      if (!isSearching) {
        searchResultsGrid.replaceChildren();
        searchResultsGrid.style.display = "none";
        noResults.hidden = true;
        return;
      }

      const matches = categoryProducts.filter((product) => matchesProduct(product, normalizedQuery));
      searchResultsGrid.replaceChildren(...matches.map(createCatalogProductCard));
      searchResultsGrid.style.display = "grid";
      noResults.hidden = matches.length > 0;
      return;
    }

    const normalizedTerms = normalizedQuery.split(/\s+/).map(normalizeSearchText).filter(Boolean);
    let visibleCount = 0;

    document.querySelectorAll(".product-card").forEach((card) => {
      let product = {};
      try {
        product = card.dataset.productData ? JSON.parse(card.dataset.productData) : {};
      } catch (error) {
        console.error("Could not read product data for search.", error);
      }
      const matches = normalizedTerms.length === 0 || matchesProduct({
        ...product,
        title: product.title || card.dataset.name,
        brand: product.brand || card.querySelector(".daily-pick-info strong")?.textContent,
        description: product.description || card.textContent
      }, normalizedQuery);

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
  filterProducts(searchInput.value);

  document.querySelectorAll(".header-actions button").forEach((button) => {
    button.addEventListener("click", () => button.blur());
  });
}

function createCatalogProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.name = product.title;
  card.dataset.productData = JSON.stringify({
    brand: product.brand,
    title: product.title,
    description: product.description,
    price: product.price,
    currency: "$",
    size: product.size,
    condition: product.condition,
    color: product.color,
    category: product.category,
    gender: product.gender,
    cat: product.cat,
    image: product.image,
    fallback: product.fallback || ""
  });

  const imageLink = document.createElement("a");
  imageLink.className = "product-image daily-pick-image";
  imageLink.href = "#";
  imageLink.setAttribute("aria-label", `${product.brand} ${product.title}`);

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = `${product.color} ${product.title}`;
  if (product.fallback) {
    image.onerror = () => {
      image.onerror = null;
      image.src = product.fallback;
    };
  }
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
  return card;
}

function initLoadMore() {
  const grid = document.querySelector("#daily-picks-grid");
  const button = document.querySelector(".load-more-button");
  if (!grid || !button) {
    return;
  }

  const remainingProducts = [...extraProducts];
  button.addEventListener("click", () => {
    const nextProducts = remainingProducts.splice(0, 6);
    nextProducts.forEach((product) => grid.append(createCatalogProductCard(product)));
    if (remainingProducts.length === 0) {
      button.hidden = true;
    }
  });
}

function initCategoryPage() {
  const grid = document.querySelector("[data-category-grid]");
  if (!grid) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const gender = (params.get("gender") || "menswear").toLowerCase();
  const category = (params.get("cat") || "tops").toLowerCase();
  const categoryLabels = {
    "t-shirts": "Tops / T-Shirts",
    hoodies: "Hoodies",
    outerwear: "Outerwear",
    bottoms: "Bottoms",
    footwear: "Footwear",
    accessories: "Accessories",
    bags: "Bags"
  };
  const normalizedCategory = category === "tops" ? "t-shirts" : category;
  const categoryLabel = categoryLabels[normalizedCategory] || "Tops / T-Shirts";
  const matches = categoryProducts.filter((product) => {
    const productCategory = String(product.cat || product.subcat || product.type || product.category || "")
      .toLowerCase()
      .replace(/\s+/g, "-");
    const productGender = String(product.gender || "").toLowerCase();
    return productCategory === normalizedCategory && (productGender === gender || productGender === "unisex");
  });

  document.querySelector("#category-title").textContent = `${gender === "menswear" ? "Menswear" : "Womenswear"}: ${categoryLabel}`;
  document.querySelector("#category-count").textContent = `${matches.length} ${matches.length === 1 ? "item" : "items"}`;
  document.querySelector("#category-empty").hidden = matches.length > 0;
  matches.forEach((product) => grid.append(createCatalogProductCard(product)));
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

function initProfileMenu() {
  const menu = document.querySelector(".profile-menu");
  if (!menu) {
    return;
  }

  const toggle = menu.querySelector(".profile-button");
  const dropdown = menu.querySelector(".profile-dropdown");
  const supportButton = menu.querySelector("[data-open-support]");
  const modalMarkup = `
    <div class="support-modal-backdrop" data-support-backdrop hidden>
      <section class="support-dialog" role="dialog" aria-modal="true" aria-labelledby="support-title">
        <button class="support-close" type="button" aria-label="Close support form">×</button>
        <h2 id="support-title">Contact Support</h2>
        <form class="support-form">
          <label for="support-email">
            Email
            <input id="support-email" name="email" type="email" autocomplete="email" required />
          </label>
          <label for="support-phone">
            Phone Number
            <input id="support-phone" name="phone" type="tel" autocomplete="tel" required />
          </label>
          <label for="support-message">
            Message
            <textarea id="support-message" name="message"></textarea>
          </label>
          <button type="submit">SEND REQUEST</button>
        </form>
        <p class="support-confirmation" role="status" tabindex="-1" hidden>
          Request sent! Our team will contact you shortly.
        </p>
      </section>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", modalMarkup);

  const backdrop = document.querySelector("[data-support-backdrop]");
  const closeButton = backdrop.querySelector(".support-close");
  const form = backdrop.querySelector(".support-form");
  const confirmation = backdrop.querySelector(".support-confirmation");
  const closeMenu = () => {
    dropdown.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  };
  const closeModal = () => {
    backdrop.hidden = true;
    toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    dropdown.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) {
      closeMenu();
    }
  });

  supportButton.addEventListener("click", () => {
    closeMenu();
    form.reset();
    form.hidden = false;
    confirmation.hidden = true;
    backdrop.hidden = false;
    backdrop.querySelector("#support-email").focus();
  });

  closeButton.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    if (!backdrop.hidden) {
      closeModal();
    } else {
      closeMenu();
    }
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

  if (new URLSearchParams(window.location.search).get("tab") === "favorites") {
    document.querySelector('.profile-tabs button[data-panel="favorites"]')?.click();
  }
}

initSearch();
initLoadMore();
initCategoryPage();
initSellForm();
initProfile();
initProfileTabs();
initProfileMenu();
initProductNavigation();
initProductDetail();
