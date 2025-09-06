import React from 'react';
import { Lightbulb, Heart, Sun } from 'lucide-react';

const ExpertTipsSection: React.FC = () => {
  const tips = [
    {
      icon: Lightbulb,
      title: 'Routine Matinale',
      description: 'Commencez votre journée avec un nettoyant doux, suivi d\'un sérum hydratant et d\'une crème avec SPF.',
      color: 'blue'
    },
    {
      icon: Heart,
      title: 'Hydratation',
      description: 'L\'hydratation est la clé d\'une peau saine. Utilisez des produits contenant de l\'acide hyaluronique.',
      color: 'green'
    },
    {
      icon: Sun,
      title: 'Protection Solaire',
      description: 'Appliquez un écran solaire SPF 30+ tous les jours, même en hiver, pour protéger votre peau.',
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-100 text-blue-600';
      case 'green':
        return 'bg-green-100 text-green-600';
      case 'purple':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">CONSEILS D'EXPERTS</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Les meilleurs conseils de nos dermatologues pour une peau parfaite
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg">
              <div className={`w-12 h-12 ${getColorClasses(tip.color)} rounded-full flex items-center justify-center mb-4`}>
                <tip.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tip.title}</h3>
              <p className="text-gray-600 text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertTipsSection;