/* IZDE TAXI — негізгі модуль */

(function () {
  "use strict";

  const STORAGE_KEY = "izde_taxi_orders_v1";

  let selectedVehicle = "standard";

  function getOrders() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (error) {
      return [];
    }
  }

  function saveOrders(orders) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      return true;
    } catch (error) {
      return false;
    }
  }

  function money(value) {
    return Number(value || 0).toLocaleString("kk-KZ") + " ₸";
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function render() {
    const root = document.getElementById("taxiSection");

    if (!root) {
      console.warn("IZDE TAXI: #taxiSection контейнері табылмады.");
      return;
    }

    const data = window.IZDE_TAXI_DATA;
    const driverAPI = window.IZDE_TAXI_DRIVER;

    if (!data || !driverAPI) {
      root.innerHTML = `
        <div class="izde-taxi">
          <h2>IZDE TAXI</h2>
          <p>Қажетті JavaScript файлдары жүктелмеді.</p>
        </div>
      `;
      return;
    }

    const driver = driverAPI.getData();
    const orders = getOrders();

    root.innerHTML = `
      <div class="izde-taxi">
        <header class="taxi-header">
          <div>
            <strong>IZDE TAXI</strong>
            <small>Қазақстандық такси қызметі</small>
          </div>
          <span class="taxi-city">${escapeHTML(data.city)}</span>
        </header>

        <section class="taxi-hero">
          <h2>Қала ішінде ыңғайлы сапар</h2>
          <p>Өз көлігіңізді таңдап, сапарыңызды жоспарлаңыз.</p>
        </section>

        <section class="taxi-panel">
          <h3>Көлік таңдау</h3>
          <div class="taxi-vehicles">
            ${data.vehicles.map(vehicle => `
              <button
                type="button"
                class="taxi-vehicle ${selectedVehicle === vehicle.id ? "active" : ""}"
                data-vehicle="${escapeHTML(vehicle.id)}"
              >
                <strong>${escapeHTML(vehicle.name)}</strong>
                <span>${escapeHTML(vehicle.description)}</span>
                <small>${vehicle.capacity} орын</small>
                <b>Бастапқы баға: ${money(vehicle.basePrice)}</b>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="taxi-panel">
          <h3>Сапарға тапсырыс беру</h3>

          <label for="taxiFrom">Қай жерден?</label>
          <input id="taxiFrom" type="text" placeholder="Мекенжайды енгізіңіз">

          <label for="taxiTo">Қай жерге?</label>
          <input id="taxiTo" type="text" placeholder="Баратын мекенжай">

          <label for="taxiDistance">Қашықтық (км)</label>
          <input id="taxiDistance" type="number" min="1" max="500" step="0.1" placeholder="Мысалы: 5">

          <div class="taxi-price">
            <span>Болжамды жолақы</span>
            <strong id="taxiPrice">0 ₸</strong>
          </div>

          <button type="button" id="taxiBook" class="taxi-main-button">
            Тапсырыс беру
          </button>

          <p class="taxi-note">
            Демо нұсқа: тапсырыс осы құрылғыда ғана сақталады.
          </p>
        </section>

        <section class="taxi-panel">
          <h3>Жүргізуші кабинеті</h3>

          ${driver.registered ? `
            <p><strong>${escapeHTML(driver.name)}</strong></p>
            <p>${escapeHTML(driver.phone)}</p>
            <p>Көлік нөмірі: ${escapeHTML(driver.plate)}</p>
            <p>Күйі: <strong>${driver.online ? "Желіде" : "Желіде емес"}</strong></p>
            <button type="button" id="taxiOnline" class="taxi-main-button">
              ${driver.online ? "Желіден шығу" : "Желіге қосылу"}
            </button>
          ` : `
            <label for="taxiDriverName">Аты-жөні</label>
            <input id="taxiDriverName" type="text" placeholder="Аты-жөніңіз">

            <label for="taxiDriverPhone">Телефон</label>
            <input id="taxiDriverPhone" type="tel" placeholder="+7...">

            <label for="taxiDriverVehicle">Көлік түрі</label>
            <select id="taxiDriverVehicle">
              ${data.vehicles.map(vehicle => `
                <option value="${escapeHTML(vehicle.id)}">${escapeHTML(vehicle.name)}</option>
              `).join("")}
            </select>

            <label for="taxiDriverPlate">Көлік нөмірі</label>
            <input id="taxiDriverPlate" type="text" placeholder="Мысалы: 777 ABC 17">

            <button type="button" id="taxiRegister" class="taxi-main-button">
              Жүргізуші ретінде тіркелу
            </button>
          `}
        </section>

        <section class="taxi-panel">
          <h3>Менің тапсырыстарым</h3>
          <div id="taxiOrders">
            ${orders.length ? orders.slice().reverse().map(order => `
              <article class="taxi-order">
                <strong>${escapeHTML(order.from)} → ${escapeHTML(order.to)}</strong>
                <p>${escapeHTML(order.vehicleName)} · ${escapeHTML(order.distance)} км</p>
                <b>${money(order.price)}</b>
                <small>Күйі: ${escapeHTML(order.status === "new" ? "Жаңа" : order.status === "accepted" ? "Қабылданды" : "Бас тартылды")}</small>
                ${order.status === "new" ? `
                  <button type="button" class="taxi-cancel" data-cancel="${escapeHTML(order.id)}">
                    Бас тарту
                  </button>
                ` : ""}
              </article>
            `).join("") : "<p>Әзірге тапсырыс жоқ.</p>"}
          </div>
        </section>
      </div>
    `;

    bindEvents();
  }

  function updatePrice() {
    const distanceInput = document.getElementById("taxiDistance");
    const priceOutput = document.getElementById("taxiPrice");

    if (!distanceInput || !priceOutput) return;

    const distance = Number(distanceInput.value);
    const price = window.IZDE_TAXI_DATA.calculatePrice(
      selectedVehicle,
      distance
    );

    priceOutput.textContent = money(price);
  }

  function bindEvents() {
    const root = document.getElementById("taxiSection");
    if (!root) return;

    root.querySelectorAll("[data-vehicle]").forEach(button => {
      button.addEventListener("click", () => {
        selectedVehicle = button.dataset.vehicle;
        render();
      });
    });

    const distanceInput = document.getElementById("taxiDistance");

    if (distanceInput) {
      distanceInput.addEventListener("input", updatePrice);
    }

    const bookButton = document.getElementById("taxiBook");

    if (bookButton) {
      bookButton.addEventListener("click", () => {
        const from = document.getElementById("taxiFrom").value.trim();
        const to = document.getElementById("taxiTo").value.trim();
        const distance = Number(distanceInput.value);

        if (!from || !to || !Number.isFinite(distance) || distance <= 0 || distance > 500) {
          alert("Мекенжайларды және 1–500 км аралығындағы қашықтықты дұрыс енгізіңіз.");
          return;
        }

        const vehicle = window.IZDE_TAXI_DATA.vehicles.find(
          item => item.id === selectedVehicle
        );

        if (!vehicle) {
          alert("Көлік түрі табылмады.");
          return;
        }

        const orders = getOrders();

        const order = {
          id: Date.now().toString(),
          from,
          to,
          distance,
          vehicleId: vehicle.id,
          vehicleName: vehicle.name,
          price: window.IZDE_TAXI_DATA.calculatePrice(
            vehicle.id,
            distance
          ),
          status: "new",
          createdAt: new Date().toISOString()
        };

        orders.push(order);

        if (!saveOrders(orders)) {
          alert("Тапсырысты сақтау мүмкін болмады.");
          return;
        }

        alert("Демо тапсырысы сақталды.");
        render();
      });
    }

    const registerButton = document.getElementById("taxiRegister");

    if (registerButton) {
      registerButton.addEventListener("click", () => {
        const result = window.IZDE_TAXI_DRIVER.register({
          name: document.getElementById("taxiDriverName").value,
          phone: document.getElementById("taxiDriverPhone").value,
          vehicle: document.getElementById("taxiDriverVehicle").value,
          plate: document.getElementById("taxiDriverPlate").value
        });

        alert(result.message);

        if (result.success) render();
      });
    }

    const onlineButton = document.getElementById("taxiOnline");

    if (onlineButton) {
      onlineButton.addEventListener("click", () => {
        const result = window.IZDE_TAXI_DRIVER.toggleOnline();
        alert(result.message);
        render();
      });
    }

    root.querySelectorAll("[data-cancel]").forEach(button => {
      button.addEventListener("click", () => {
        const orderId = button.dataset.cancel;
        const orders = getOrders();
        const order = orders.find(item => String(item.id) === String(orderId));

        if (!order || order.status !== "new") return;

        order.status = "cancelled";

        if (!saveOrders(orders)) {
          alert("Өзгерісті сақтау мүмкін болмады.");
          return;
        }

        render();
      });
    });
  }

  function init() {
    render();
  }

  window.IZDE_TAXI = {
    init,
    render,
    updatePrice
  };
})();
window.IZDE_TAXI.init();
