import { Link } from 'react-router-dom';

const timelineData = [
  { year: '1992', title: 'Founded', description: 'LUXE was born from a vision to revolutionize luxury fashion' },
  { year: '2009', title: 'Global Expansion', description: 'Opened flagship stores in Paris, Milan, and New York' },
  { year: '2016', title: 'Digital Innovation', description: 'Launched our award-winning e-commerce platform' },
  { year: '2020', title: 'Sustainability Focus', description: 'Committed to 100% sustainable luxury fashion' },
  { year: '2024', title: 'Future Vision', description: 'Leading the next generation of fashion technology' }
];

const defaultStyles = {
  section: '',
  container: '',
  heading: ''
};

const InteractiveTimeline = ({ isVisible = {}, styles = defaultStyles }) => (
  <section className={`${styles.section} bg-black text-white`}>
   <br></br>
   <h2 className={`${styles.heading} text-center mb-16 text-yellow-500 text-5xl`}>
  <Link to="/about" className="cursor-pointer ">
    ABOUT US
  </Link>
</h2>
    <div className={styles.container}>
     <h2 className={`${styles.heading} text-center mb-16  text-2xl`}>Our Journey</h2>

      <div className="relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full" />
        {timelineData.map((item, index) => (
          <div 
            key={item.year}
            className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} ${
              (isVisible[`timeline-${index}`] === undefined || isVisible[`timeline-${index}`]) ? '' : 'opacity-0'
            }`}
            id={`timeline-${index}`}
            data-animate
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}> 
              <div className="group cursor-pointer">
                <div className="text-3xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {item.year}
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-400 rounded-full border-4 border-gray-900 hover:scale-125 transition-transform duration-300 cursor-pointer" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default InteractiveTimeline;
