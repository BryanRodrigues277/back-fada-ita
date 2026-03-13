import React from 'react';
import { Video, Smartphone, Wrench, Users, Gift, Award } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Video,
      title: "📺 Video Lezioni Passo dopo Passo",
      description: "Impara a creare fate amigurumi anche senza esperienza, con spiegazioni facili e didattiche."
    },
    {
      icon: Smartphone,
      title: "📱 Accesso Immediato + App per Cellulare",
      description: "Studia dove vuoi, quando vuoi."
    },
    {
      icon: Wrench,
      title: "🧶 Materiali Accessibili",
      description: "Usa materiali semplici e accessibili — filo, ago e imbottitura."
    },
    {
      icon: Users,
      title: "💡 Perfetto per i Principianti",
      description: "Non è necessario aver lavorato all'uncinetto prima. È ideale per tutte le età e livelli."
    },
    {
      icon: Gift,
      title: "🎁 4 Bonus Esclusivi",
      description: "Lista di Fornitori, Lezione sul Prezzo, Come Fotografare per Vendere e Come Imballare e Spedire Risparmiando."
    },
    {
      icon: Award,
      title: "🧸 Tecniche di Uncinetto",
      description: "Impara a creare fate amigurumi con dettagli adorabili e tecniche professionali."
    }
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h3 className="text-3xl md:text-4xl font-black text-center text-gray-800 mb-10 leading-tight">
          Riepilogo di Tutto Ciò Che Riceverai
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {benefit.title}
                </h4>

                <p className="text-gray-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;