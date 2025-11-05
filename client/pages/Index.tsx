import { Hero } from "@/components/Hero";
import { Lightbulb, Sprout, MapPin, Network, Zap } from "lucide-react";

export default function Index() {
  const components = [
    {
      icon: <Lightbulb className="w-7 h-7 text-emerald-600" />,
      title: "FinEduca",
      description:
        "Educación financiera integral y accesible para productores rurales, emprendedores y pequeños empresarios de Sesquilé.",
      borderColor: "border-emerald-300",
      bgColor: "bg-emerald-100",
      textColor: "text-emerald-600",
    },
    {
      icon: <Sprout className="w-7 h-7 text-teal-600" />,
      title: "AgroInnova",
      description:
        "Integración de tecnología agrícola sostenible con prácticas tradicionales para maximizar productividad y cuidado ambiental.",
      borderColor: "border-teal-300",
      bgColor: "bg-teal-100",
      textColor: "text-teal-600",
    },
    {
      icon: <MapPin className="w-7 h-7 text-blue-600" />,
      title: "Sesquilé Transforma",
      description:
        "Transformación territorial mediante proyectos de infraestructura, vivienda digna y espacios públicos de calidad.",
      borderColor: "border-blue-300",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
    },
    {
      icon: <Network className="w-7 h-7 text-purple-600" />,
      title: "Sesquilé Conecta",
      description:
        "Conectividad digital y redes de colaboración que integran actores públicos, privados y comunitarios en ecosistemas de valor.",
      borderColor: "border-purple-300",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
    },
    {
      icon: <Zap className="w-7 h-7 text-orange-600" />,
      title: "Sesquilé Innova",
      description:
        "Centro de innovación territorial que impulsa emprendimiento, investigación aplicada y transferencia tecnológica.",
      borderColor: "border-orange-300",
      bgColor: "bg-orange-100",
      textColor: "text-orange-600",
    },
  ];

  return (
    <main className="w-full bg-white">
      <Hero />

      {/* Strategic Components Section */}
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
              <div
                key={index}
                className={`relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:scale-105 h-full bg-white border-2 rounded-lg p-6 sm:p-8 flex flex-col justify-between ${component.borderColor}`}
              >
                {/* Background accent */}
                <div className={`absolute inset-0 opacity-5 ${component.bgColor}`} />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon container */}
                  <div className="mb-4">
                    <div
                      className={`w-14 h-14 rounded-lg ${component.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      {component.icon}
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      {component.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      {component.description}
                    </p>
                  </div>

                  {/* Learn more link */}
                  <div className="pt-4 mt-6">
                    <button
                      className={`text-sm font-semibold transition-colors ${component.textColor} hover:opacity-80`}
                    >
                      Más información →
                    </button>
                  </div>
                </div>
              </div>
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

      {/* Footer CTA Section */}
      <section className="w-full py-16 sm:py-24 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Sé parte del cambio territorial
          </h2>
          <p className="text-lg sm:text-xl text-emerald-50 max-w-2xl mx-auto">
            Únete a una comunidad de líderes, emprendedores y ciudadanos comprometidos con transformar el futuro rural de Sesquilé.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-6 sm:px-8 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-300">
              Registrarse como actor
            </button>
            <button className="px-6 sm:px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors duration-300">
              Descargar propuesta completa
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
