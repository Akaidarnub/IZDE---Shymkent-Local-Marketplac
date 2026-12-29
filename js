/* IZDE TAXI — көлік түрлері мен тарифтер */

window.IZDE_TAXI_DATA = {
  brand: "IZDE TAXI",
  currency: "₸",
  city: "Шымкент",

  vehicles: [
    {
      id: "standard",
      name: "IZDE Standard",
      description: "Күнделікті жайлы сапар",
      price: 1000,
      icon: "🚕",
      image: "assets/taxi-standard.png"
    },
    {
      id: "comfort",
      name: "IZDE Comfort",
      description: "Кең әрі жайлы көлік",
      price: 1500,
      icon: "🚘",
      image: "assets/taxi-comfort.png"
    },
    {
      id: "minivan",
      name: "IZDE Minivan",
      description: "Отбасы және үлкен топ",
      price: 2000,
      icon: "🚐",
      image: "assets/taxi-minivan.png"
    }
  ],

  calculatePrice(vehicleId, distance) {
    const vehicle = this.vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return 0;

    return Math.round(vehicle.price + Math.max(0, distance) * 100);
  }
};
/* IZDE TAXI — жүргізуші кабинеті */

window.IZDE_TAXI_DRIVER = {
  storage: "izde_taxi_driver_v1",

  getData() {
    try {
      return JSON.parse(localStorage.getItem(this.storage)) || {
        name: "",
        car: "",
        plate: "",
        online: false,
        orders: []
      };
    } catch {
      return {
        name: "",
        car: "",
        plate: "",
        online: false,
        orders: []
      };
    }
  },

  save(data) {
    localStorage.setItem(this.storage, JSON.stringify(data));
  },

  register(name, car, plate) {
    if (!name.trim() || !car.trim() || !plate.trim()) {
      alert("Барлық мәліметті толтырыңыз!");
      return;
    }

    const data = this.getData();
    data.name = name.trim();
    data.car = car.trim();
    data.plate = plate.trim();
    this.save(data);

    alert("Демо жүргізуші профилі жасалды!");
    if (window.IZDE_TAXI) window.IZDE_TAXI.render();
  },

  toggleOnline() {
    const data = this.getData();

    if (!data.name || !data.car || !data.plate) {
      alert("Алдымен жүргізуші ретінде тіркеліңіз.");
      return;
    }

    data.online = !data.online;
    this.save(data);

    if (window.IZDE_TAXI) window.IZDE_TAXI.render();
  },

  acceptOrder(orderId) {
    const orders = JSON.parse(
      localStorage.getItem("izde_taxi_orders_v1") || "[]"
    );

    const order = orders.find(o => o.id === orderId);
    const driver = this.getData();

    if (!order || !driver.online) return;

    order.status = "Жүргізуші қабылдады";
    order.driver = driver.name;

    this.save({
      ...driver,
      orders: [...driver.orders, orderId]
    });

    localStorage.setItem(
      "izde_taxi_orders_v1",
      JSON.stringify(orders)
    );

    if (window.IZDE_TAXI) window.IZDE_TAXI.render();
  }
};
