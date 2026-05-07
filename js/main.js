/* ============================================
   SAINT GEORGE BISTRO — main.js
   ============================================ */

/* ---------- MENU DATA ---------- */
const menuData = {
  Starters: [
    { name: "Onion Soup Gratinée",     price: "$16", desc: "Classic French onion soup, slow-caramelized onions, gruyère crust, toasted crouton",           tag: "House Favorite" },
    { name: "Escargot de Bourgogne",   price: "$18", desc: "Burgundy snails baked in garlic-herb butter, served with crusty baguette",                     tag: "" },
    { name: "Pâté Maison",             price: "$15", desc: "House-made charcuterie, cornichons, whole grain mustard, grilled sourdough",                   tag: "Chef's Selection" },
    { name: "Mushroom Bisque",         price: "$14", desc: "Wild mushroom velouté, crème fraîche, chervil, truffle oil",                                   tag: "" },
    { name: "Salade Lyonnaise",        price: "$17", desc: "Frisée, lardons, poached egg, warm shallot vinaigrette",                                       tag: "Lunch Special" },
    { name: "Artisan Cheeses",         price: "$22", desc: "Selection of three imported French cheeses, honeycomb, seasonal fruit compote",                 tag: "" },
  ],
  Mains: [
    { name: "Boeuf Bourguignon",       price: "$38", desc: "Braised beef in Burgundy wine, pearl onions, lardons, mushrooms, pommes purée",                tag: "House Favorite" },
    { name: "Steak Frites",            price: "$42", desc: "Certified Angus hanger steak, herb butter, crispy Belgian frites, dijonnaise",                 tag: "" },
    { name: "Rainbow Trout Amandine",  price: "$34", desc: "Pan-seared brook trout, brown butter, toasted almonds, French green beans",                    tag: "Chef's Selection" },
    { name: "Poulet Rôti",             price: "$32", desc: "Roasted free-range chicken, jus, seasonal vegetables, pommes dauphinoise",                     tag: "" },
    { name: "Steak au Poivre",         price: "$46", desc: "Filet mignon, cognac peppercorn cream sauce, haricots verts",                                  tag: "" },
    { name: "Sole Meunière",           price: "$38", desc: "Dover sole, brown butter, capers, lemon, steamed jasmine rice",                                tag: "" },
  ],
  RawBar: [
    { name: "Oysters on the Half Shell", price: "MKT", desc: "Half dozen Atlantic oysters, mignonette, fresh horseradish, lemon",                         tag: "Daily Fresh" },
    { name: "Jumbo Shrimp Cocktail",   price: "$19", desc: "Five jumbo shrimp, classic cocktail sauce, lemon, horseradish cream",                          tag: "House Favorite" },
    { name: "Tuna Tartare",            price: "$24", desc: "Yellowfin tuna, avocado, shallot, sesame vinaigrette, wonton crisps",                          tag: "" },
    { name: "Crab Salad",              price: "$21", desc: "Jumbo lump crab, celery root rémoulade, micro greens, tarragon",                               tag: "Seasonal" },
    { name: "Seafood Tower",           price: "$68", desc: "Oysters, shrimp, crab, smoked salmon, tuna tartare — for two",                                 tag: "For Two" },
    { name: "Smoked Salmon Rillette",  price: "$18", desc: "House-smoked salmon, crème fraîche, dill, capers, blini",                                      tag: "" },
  ],
  Desserts: [
    { name: "Crème Brûlée",            price: "$12", desc: "Classic Tahitian vanilla custard, caramelized sugar crust, fresh berries",                     tag: "House Favorite" },
    { name: "Chocolate Mousse",        price: "$13", desc: "Valrhona dark chocolate, hand-whipped, espresso anglaise",                                     tag: "Chef's Selection" },
    { name: "Profiteroles",            price: "$12", desc: "Choux pastry, vanilla bean ice cream, warm chocolate sauce",                                   tag: "" },
    { name: "Tarte Tatin",             price: "$14", desc: "Caramelized apple tart, flaky pastry, crème fraîche, calvados caramel",                        tag: "" },
    { name: "Île Flottante",           price: "$11", desc: "Floating island meringue, crème anglaise, praline, caramel lace",                              tag: "" },
    { name: "Cheese Selection",        price: "$18", desc: "Three French cheeses, quince paste, walnuts, baguette — paired with Sauternes",                tag: "" },
  ],
};

/* ---------- RENDER MENU ---------- */
function renderMenu(category) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const items = menuData[category] || [];
  grid.innerHTML = items.map(function(item) {
    return (
      '<div class="menu-item">' +
        '<div class="menu-item-header">' +
          '<span class="menu-item-name">' + item.name + '</span>' +
          '<span class="menu-item-price">' + item.price + '</span>' +
        '</div>' +
        '<p class="menu-item-desc">' + item.desc + '</p>' +
        (item.tag ? '<span class="menu-item-tag">' + item.tag + '</span>' : '') +
      '</div>'
    );
  }).join('');
}

/* ---------- MENU TABS ---------- */
function initMenuTabs() {
  var tabs = document.querySelectorAll(".menu-tab");
  tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
      tabs.forEach(function(t) { t.classList.remove("active"); });
      tab.classList.add("active");
      renderMenu(tab.getAttribute("data-cat"));
    });
  });
  // Render first tab on load
  renderMenu("Starters");
}

/* ---------- NAVBAR SCROLL EFFECT ---------- */
function initNavbar() {
  var navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", function() {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

/* ---------- HAMBURGER MENU (mobile) ---------- */
function initHamburger() {
  var hamburger = document.getElementById("hamburger");
  var navLinks  = document.querySelector(".nav-links");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", function() {
    var isOpen = navLinks.style.display === "flex";
    if (isOpen) {
      navLinks.style.display = "none";
    } else {
      navLinks.style.cssText = "display:flex; flex-direction:column; position:absolute; top:60px; left:0; right:0; background:rgba(26,21,16,0.98); padding:1.5rem 5%; gap:1.2rem;";
    }
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      navLinks.style.display = "none";
    });
  });
}

/* ---------- FADE-UP ANIMATIONS ---------- */
function initFadeUp() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-up").forEach(function(el) {
    observer.observe(el);
  });
}

/* ---------- RESERVATION FORM ---------- */
function initReservationForm() {
  var btn = document.getElementById("submitBtn");
  var msg = document.getElementById("formMsg");
  if (!btn || !msg) return;

  btn.addEventListener("click", function() {
    var name    = document.querySelector('input[placeholder="Your name"]');
    var email   = document.querySelector('input[type="email"]');
    var date    = document.querySelector('input[type="date"]');
    var guests  = document.querySelector('input[type="number"]');

    if (!name.value || !email.value || !date.value || !guests.value) {
      msg.style.color = "#E07070";
      msg.textContent = "Please fill in all required fields.";
      return;
    }

    msg.style.color = "#B8965A";
    msg.textContent = "Thank you, " + name.value + "! We will confirm your reservation shortly.";
    btn.textContent = "Request Sent ✓";
    btn.style.background = "#3D3020";
    btn.style.cursor = "default";
    btn.disabled = true;
  });
}

/* ---------- INIT ALL ---------- */
document.addEventListener("DOMContentLoaded", function() {
  initNavbar();
  initMenuTabs();
  initHamburger();
  initFadeUp();
  initReservationForm();
});
