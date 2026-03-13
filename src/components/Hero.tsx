import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 pb-8 px-4 text-center bg-white">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight text-center">
          Aspetta! Non andare via ancora...
        </h1>

        <h2 className="text-xl md:text-2xl font-medium text-gray-600 mb-6 text-center">
          Abbiamo una proposta <span className="text-red-600 font-semibold">speciale</span> per te!
        </h2>

        <div className="bg-white p-8 rounded-2xl border-2 border-red-200 max-w-3xl mx-auto shadow-lg">
          <div className="text-center mb-4">
            <span className="text-4xl">🧸</span>
          </div>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center">
            Abbiamo notato que hai dimostrato <strong>interesse per le Fate Amigurumi</strong> e abbiamo preparato uno <strong>sconto finale del 50%</strong> per assicurarci che tu non perda questa opportunità di creare adorabili fate all'uncinetto!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;