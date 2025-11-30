import React, { useState, useEffect } from 'react';

function PromotionsAds() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const ads = [
    'https://static1.bigstockphoto.com/9/8/1/large1500/1895969.jpg',
    'https://www.itdp.org/wp-content/uploads/2019/08/Public-Transport.jpg',
    'https://www.mentalhealth.org.uk/sites/default/files/2023-11/mitchell-johnson-nd5oU1Duhf0-unsplash.jpg',
    'https://cdn-imgix-open.headout.com/blog/media/images/new/London+Public+Transportation.jpg?auto=compress&fm=pjpg&fit=min&q=30&crop=faces',
    'https://pronto-core-cdn.prontomarketing.com/2/wp-content/uploads/sites/2064/2018/03/Transit-Media1.jpg',
    'https://c.pxhere.com/photos/78/67/trams_buses_trains_boats_transport_publictransport_hongkong_hongkongtrams-177312.jpg!d',
    'https://vectormedia.com/wp-content/uploads/2018/11/2x3_MTA-King-Kong-HR-Block.jpg',
    'https://www.unitestudents.com/UniteStudents/media/CommonRoom/2017/07/london-red-bus-on-street-with-people.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ads.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [ads.length]);

  return (
    <div className="w-full">
      {/* Smart Highlighted Heading */}
      <div className="mx-auto mb-6 max-w-4xl text-center">
        <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold tracking-wide">
            📺 DIGITAL PROMOTIONS & ADVERTISEMENTS
          </h2>
          <p className="text-sm md:text-base font-medium opacity-90">
            Discover the latest transport and mobility solutions
          </p>
        </div>
      </div>

      {/* Full-bleed carousel */}
      <div className="relative overflow-hidden w-screen ml-[calc(50%-50vw)] mr-[calc(50%-50vw)]">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {ads.map((ad, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <img
                src={ad}
                alt={`Advertisement ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-80 md:h-[500px] object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {ads.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + ads.length) % ads.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        >
          ‹
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % ads.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default PromotionsAds;
