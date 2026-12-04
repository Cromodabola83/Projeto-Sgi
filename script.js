const scooters = [
  { name: "EON City", price: 1499, range: 45, speed: 35, weight: "14.8 kg", monthly: 125, use: "Everyday commuter", badge: "Best seller", rating: "4.9", reviews: "128", finish: "Midnight", filter: "none", rotation: "0deg" },
  { name: "EON Pro", price: 1899, range: 62, speed: 45, weight: "16.2 kg", monthly: 159, use: "Performance commuter", badge: "New", rating: "4.8", reviews: "74", finish: "Carbon", filter: "contrast(1.08) brightness(.92)", rotation: "-2deg" },
  { name: "EON Air", price: 1199, range: 36, speed: 30, weight: "11.9 kg", monthly: 100, use: "Portable commuter", badge: "Lightest", rating: "4.7", reviews: "96", finish: "Stone", filter: "grayscale(1) brightness(1.2) contrast(.82)", rotation: "0deg" },
]

const catalog = [
  scooters[0],
  scooters[1],
  scooters[2],
  { name: "EON City S", price: 1649, range: 52, speed: 38, use: "Long-range commuter", finish: "Volt", filter: "sepia(.25) saturate(1.45) hue-rotate(18deg)", rotation: "2deg" },
  { name: "EON Pro GT", price: 2199, range: 70, speed: 50, use: "Ultimate performance", finish: "Graphite", filter: "grayscale(.75) contrast(1.2) brightness(.82)", rotation: "-1deg" },
  { name: "EON Air Mini", price: 999, range: 30, speed: 25, use: "Ultra-light commuter", finish: "Cloud", filter: "grayscale(1) brightness(1.35) contrast(.75)", rotation: "1deg" },
]

const finishes = [
  { name: "Midnight Black", filter: "none" },
  { name: "Stone", filter: "grayscale(1) brightness(1.2) contrast(.82)" },
  { name: "Volt", filter: "sepia(.25) saturate(1.45) hue-rotate(18deg)" },
]

const money = (value) => `$${value.toLocaleString("en-US")}`

function setupNavigation() {
  const menuButton = document.querySelector(".menu-button")
  const mobileNav = document.querySelector(".mobile-nav")
  if (!menuButton || !mobileNav) return

  menuButton.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open")
    menuButton.setAttribute("aria-expanded", String(open))
  })

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open")
      menuButton.setAttribute("aria-expanded", "false")
    })
  })
}

function cardMarkup(scooter, index) {
  const tag = index === 0 ? "a" : "article"
  const href = index === 0 ? ' href="./product.html" aria-label="View EON City in 3D"' : ""
  const badge = index === 0 ? "3D available" : scooter.finish
  const hover = index === 0 ? '<span class="card-cta">View in 3D <b>↻</b></span>' : ""

  return `
    <${tag}${href} class="scooter-card">
      <div class="card-visual" style="--rotation:${scooter.rotation}">
        <span>${badge}</span>
        <img src="./public/eon-scooter.png" alt="${scooter.name} electric scooter" style="filter:${scooter.filter}">
        ${hover}
      </div>
      <div class="card-copy">
        <div class="card-title-row">
          <div><h3>${scooter.name}</h3><p>${scooter.use}</p></div>
          <strong>${money(scooter.price)}</strong>
        </div>
        <div class="card-specs">
          <span><strong>${scooter.range} km</strong> range</span>
          <span><strong>${scooter.speed} km/h</strong> top speed</span>
        </div>
      </div>
    </${tag}>`
}

function setupCatalog() {
  const grid = document.querySelector("#product-grid")
  if (!grid) return

  const price = document.querySelector("#price-filter")
  const range = document.querySelector("#range-filter")
  const speed = document.querySelector("#speed-filter")
  const sort = document.querySelector("#sort-filter")
  const empty = document.querySelector("#empty-state")
  const clear = document.querySelector("#clear-filters")

  function render() {
    const results = catalog
      .filter((item) => price.value === "all" || item.price <= Number(price.value))
      .filter((item) => range.value === "all" || item.range >= Number(range.value))
      .filter((item) => speed.value === "all" || item.speed >= Number(speed.value))
      .slice()

    if (sort.value === "low") results.sort((a, b) => a.price - b.price)
    if (sort.value === "high") results.sort((a, b) => b.price - a.price)
    if (sort.value === "range") results.sort((a, b) => b.range - a.range)

    grid.innerHTML = results.map((item) => cardMarkup(item, catalog.indexOf(item))).join("")
    grid.hidden = results.length === 0
    empty.hidden = results.length !== 0
  }

  ;[price, range, speed, sort].forEach((select) => select.addEventListener("change", render))
  clear.addEventListener("click", () => {
    price.value = "all"
    range.value = "all"
    speed.value = "all"
    render()
  })
  render()
}

function setupProduct() {
  const stageImage = document.querySelector("#stage-image")
  if (!stageImage) return

  let selectedModel = 0
  let selectedFinish = 0
  let view = 0
  let cartCount = 0

  const byId = (id) => document.getElementById(id)
  const modelButtons = [...document.querySelectorAll(".model-option")]
  const finishButtons = [...document.querySelectorAll(".finish-option")]
  const thumbnails = [...document.querySelectorAll(".thumbnail")]
  const rotateButtons = [document.querySelector(".stage-rotate"), document.querySelector(".rotate-button")]
  const cartPanel = document.querySelector(".cart-panel")
  const cartCountBadge = document.querySelector(".cart-count")

  function updateImage() {
    const transforms = ["scaleX(1)", "rotate(-2deg) scale(1.035)", "scaleX(-1)", "rotate(2deg) scale(1.035)"]
    stageImage.style.transform = transforms[view]
    stageImage.style.filter = finishes[selectedFinish].filter
    stageImage.alt = `${scooters[selectedModel].name} electric scooter in ${finishes[selectedFinish].name}`
    document.querySelector(".view-count b").textContent = String(view + 1)
    thumbnails.forEach((button, index) => button.classList.toggle("active", index === view))
  }

  function updateModel() {
    const model = scooters[selectedModel]
    byId("model-name").textContent = model.name
    byId("breadcrumb-model").textContent = model.name
    byId("model-use").textContent = model.use
    byId("model-price").textContent = money(model.price)
    byId("model-monthly").textContent = model.monthly
    byId("model-range").textContent = `${model.range} km`
    byId("model-speed").textContent = `${model.speed} km/h`
    byId("model-weight").textContent = model.weight
    byId("model-rating").textContent = model.rating
    byId("model-reviews").textContent = model.reviews
    byId("product-badge").textContent = model.badge
    document.querySelector(".add-cart span").textContent = money(model.price)
    modelButtons.forEach((button, index) => button.classList.toggle("active", index === selectedModel))
    updateImage()
  }

  function updateFinish() {
    byId("finish-name").textContent = finishes[selectedFinish].name
    finishButtons.forEach((button, index) => button.classList.toggle("active", index === selectedFinish))
    updateImage()
  }

  function updateCart() {
    const model = scooters[selectedModel]
    const hasItems = cartCount > 0
    cartCountBadge.hidden = !hasItems
    cartCountBadge.textContent = cartCount
    document.querySelector(".cart-title").textContent = hasItems ? "Added to your cart" : "Your cart is empty"
    document.querySelector(".cart-summary").textContent = hasItems ? `${model.name} · ${finishes[selectedFinish].name}` : "Start with a scooter built for your ride."
    document.querySelector(".cart-item").hidden = !hasItems
    document.querySelector(".cart-checkout").hidden = !hasItems
    document.querySelector(".cart-model").textContent = model.name
    document.querySelector(".cart-price").textContent = money(model.price)
  }

  modelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedModel = Number(button.dataset.model)
      updateModel()
    })
  })

  finishButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedFinish = Number(button.dataset.finish)
      updateFinish()
    })
  })

  thumbnails.forEach((button) => {
    button.addEventListener("click", () => {
      view = Number(button.dataset.view)
      updateImage()
    })
  })

  rotateButtons.forEach((button) => {
    button.addEventListener("click", () => {
      view = (view + 1) % 4
      updateImage()
    })
  })

  document.querySelector(".add-cart").addEventListener("click", () => {
    cartCount += 1
    updateCart()
    cartPanel.hidden = false
  })
  document.querySelector(".cart-button").addEventListener("click", () => {
    cartPanel.hidden = !cartPanel.hidden
  })
  document.querySelector(".cart-close").addEventListener("click", () => {
    cartPanel.hidden = true
  })
  document.querySelector(".test-ride").addEventListener("click", (event) => {
    event.currentTarget.textContent = "Test ride requested"
  })

  updateModel()
  updateFinish()
  updateCart()
}

setupNavigation()
setupCatalog()
setupProduct()
