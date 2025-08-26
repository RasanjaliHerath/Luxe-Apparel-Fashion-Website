import { useEffect, useState } from 'react';

const statsData = [
  { label: 'Years of Excellence', value: 27, suffix: '+', color: 'text-black' },
  { label: 'Happy Customers', value: 50000, suffix: '+', color: 'text-black' },
  { label: 'Countries Served', value: 45, suffix: '+', color: 'text-black' },
  { label: 'Luxury Products', value: 2000, suffix: '+', color: 'text-black' }
];

const defaultStyles = {
  section: '',
  container: ''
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
    <section className={`${styles.section} bg-white`}>
      <div className={`${styles.container} max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12`}>
        <div 
          className={`grid grid-cols-2 lg:grid-cols-4 gap-8 ${isVisible.stats ? 'animate-scaleIn' : 'opacity-100'}`}
          id="stats"
          data-animate
        >
          {statsData.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`text-5xl lg:text-6xl font-bold ${stat.color} mb-4`}>
                {stat.label === 'Happy Customers' ? 
                  <span className="text-[#CFAF80]">{(counter.customers / 1000).toFixed(0)}K{stat.suffix}</span> :
                  stat.label === 'Luxury Products' ?
                  <span className="text-[#CFAF80]">{(counter.products / 100).toFixed(1)}K{stat.suffix}</span> :
                  <span className="text-[#CFAF80]">{counter[stat.label.toLowerCase().includes('years') ? 'years' : 'countries']}{stat.suffix}</span>
                }
              </div>
              <div className="text-lg font-medium text-black">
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
