import { useEffect, useState } from "react";

const statsData = [
  { label: "Years of Excellence", value: 27, suffix: "+", color: "from-amber-400 to-yellow-500" },
  { label: "Happy Customers", value: 50000, suffix: "+", color: "from-amber-400 to-yellow-500" },
  { label: "Countries Served", value: 45, suffix: "+", color: "from-amber-400 to-yellow-500" },
  { label: "Luxury Products", value: 2000, suffix: "+", color: "from-amber-400 to-yellow-500" }
];

const defaultStyles = {
  section: "",
  container: ""
};

const InteractiveStatsSection = ({ isVisible = {}, styles = defaultStyles }) => {
  const [counter, setCounter] = useState({
    years: 0,
    customers: 0,
    countries: 0,
    products: 0
  });

  useEffect(() => {
    const targets = {
      years: 27,
      customers: 50000,
      countries: 45,
      products: 2000
    };
    const increments = {
      years: 1,
      customers: 1000,
      countries: 1,
      products: 25
    };
    let current = { years: 0, customers: 0, countries: 0, products: 0 };
    const interval = setInterval(() => {
      let done = true;
      let next = { ...current };
      for (const key in targets) {
        if (current[key] < targets[key]) {
          next[key] = Math.min(current[key] + increments[key], targets[key]);
          done = false;
        }
      }
      setCounter(next);
      current = next;
      if (done) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`${styles.section} bg-gradient-to-r from-gray-950 to-gray-900 py-8`}>
      {/* reduced py-16 → py-8 */}
      <div className={`${styles.container} max-w-6xl mx-auto px-6`}>
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 text-center ${
            isVisible.stats ? "animate-scaleIn" : "opacity-1"
          }`}
          id="stats"
          data-animate
        >
          {statsData.map((stat, index) => (
            <div
              key={stat.label}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}
              >
                {stat.label === "Happy Customers"
                  ? `${(counter.customers / 1000).toFixed(0)}K${stat.suffix}`
                  : stat.label === "Luxury Products"
                  ? `${(counter.products / 100).toFixed(1)}K${stat.suffix}`
                  : `${
                      counter[
                        stat.label.toLowerCase().includes("years")
                          ? "years"
                          : "countries"
                      ]
                    }${stat.suffix}`}
              </div>
              <div className="text-sm font-medium text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveStatsSection;
