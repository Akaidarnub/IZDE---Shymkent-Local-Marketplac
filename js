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
