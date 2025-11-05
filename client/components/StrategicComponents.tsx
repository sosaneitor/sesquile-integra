import { Lightbulb, Sprout, MapPin, Network, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ComponentItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  colorScheme: "emerald" | "teal" | "blue" | "purple" | "orange";
}

const colorSchemes = {
  emerald: {
    border: "border-emerald-300",
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    link: "text-emerald-600 hover:text-emerald-700",
  },
  teal: {
    border: "border-teal-300",
    bg: "bg-teal-100",
    text: "text-teal-600",
    link: "text-teal-600 hover:text-teal-700",
  },
  blue: {
    border: "border-blue-300",
    bg: "bg-blue-100",
    text: "text-blue-600",
    link: "text-blue-600 hover:text-blue-700",
  },
  purple: {
    border: "border-purple-300",
    bg: "bg-purple-100",
    text: "text-purple-600",
    link: "text-purple-600 hover:text-purple-700",
  },
  orange: {
    border: "border-orange-300",
    bg: "bg-orange-100",
    text: "text-orange-600",
    link: "text-orange-600 hover:text-orange-700",
  },
};

function ComponentItem({
  icon,
  title,
  description,
  colorScheme,
}: ComponentItemProps) {
  const colors = colorSchemes[colorScheme];

  return (
    <div
      className={`relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:scale-105 h-full bg-white border-2 rounded-lg p-6 sm:p-8 flex flex-col justify-between ${colors.border}`}
    >
      {/* Background accent */}
      <div className={`absolute inset-0 opacity-5 ${colors.bg} rounded-lg`} />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon container */}
        <div className="mb-4">
          <div
            className={`w-14 h-14 rounded-lg ${colors.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
          >
            <div className={colors.text}>{icon}</div>
          </div>
        </div>

        {/* Text content */}
        <div className="space-y-3">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
            {title}
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            {description}
          </p>
        </div>

        {/* Learn more link */}
        <div className="pt-4 mt-6">
          <button
            className={`text-sm font-semibold transition-colors ${colors.link}`}
          >
            Más información →
          </button>
        </div>
      </div>
    </div>
  );
}

export function StrategicComponents() {
  const components = [
    {
      icon: <Lightbulb className="w-7 h-7" />,
      title: "FinEduca",
      description:
        "Educación financiera integral y accesible para productores rurales, emprendedores y pequeños empresarios de Sesquilé.",
      colorScheme: "emerald" as const,
    },
    {
      icon: <Sprout className="w-7 h-7" />,
      title: "AgroInnova",
      description:
        "Integración de tecnología agrícola sostenible con prácticas tradicionales para maximizar productividad y cuidado ambiental.",
      colorScheme: "teal" as const,
    },
    {
      icon: <MapPin className="w-7 h-7" />,
      title: "Sesquilé Transforma",
      description:
        "Transformación territorial mediante proyectos de infraestructura, vivienda digna y espacios públicos de calidad.",
      colorScheme: "blue" as const,
    },
    {
      icon: <Network className="w-7 h-7" />,
      title: "Sesquilé Conecta",
      description:
        "Conectividad digital y redes de colaboración que integran actores públicos, privados y comunitarios en ecosistemas de valor.",
      colorScheme: "purple" as const,
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Sesquilé Innova",
      description:
        "Centro de innovación territorial que impulsa emprendimiento, investigación aplicada y transferencia tecnológica.",
      colorScheme: "orange" as const,
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-emerald-100 border border-emerald-200">
            <p className="text-sm sm:text-base font-semibold text-emerald-800">
              Componentes Estratégicos
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Cinco Pilares de Transformación
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cada componente trabaja de forma integrada para crear un ecosistema
            de desarrollo territorial sostenible e inclusivo.
          </p>
        </div>

        {/* Components grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {components.map((component, index) => (
            <ComponentItem
              key={index}
              icon={component.icon}
              title={component.title}
              description={component.description}
              colorScheme={component.colorScheme}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-gray-700 text-base sm:text-lg mb-4">
            ¿Quieres conocer más sobre cómo estos componentes se integran para
            transformar tu territorio?
          </p>
          <button className="px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300">
            Descubre la visión completa
          </button>
        </div>
      </div>
    </section>
  );
}
