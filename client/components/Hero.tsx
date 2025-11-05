import { Button } from "@/components/ui/button";
import { Zap, Leaf, Code2, TrendingUp, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Rural landscape gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-100/20 via-transparent to-transparent" />
        
        {/* Tech symbols - floating elements */}
        <div className="absolute top-10 right-10 text-emerald-200/30 animate-pulse">
          <Code2 className="w-20 h-20" />
        </div>
        <div className="absolute top-1/4 left-5 text-blue-200/20 animate-pulse" style={{ animationDelay: "0.5s" }}>
          <TrendingUp className="w-16 h-16" />
        </div>
        <div className="absolute bottom-20 right-1/3 text-teal-200/20 animate-pulse" style={{ animationDelay: "1s" }}>
          <Leaf className="w-24 h-24" />
        </div>
        <div className="absolute top-1/3 right-1/4 text-emerald-200/15 animate-pulse" style={{ animationDelay: "1.5s" }}>
          <Zap className="w-14 h-14" />
        </div>
        <div className="absolute bottom-1/4 left-1/4 text-blue-200/15 animate-pulse" style={{ animationDelay: "2s" }}>
          <Users className="w-20 h-20" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(0deg, transparent 24%, rgba(16, 185, 129, .05) 25%, rgba(16, 185, 129, .05) 26%, transparent 27%, transparent 74%, rgba(16, 185, 129, .05) 75%, rgba(16, 185, 129, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(16, 185, 129, .05) 25%, rgba(16, 185, 129, .05) 26%, transparent 27%, transparent 74%, rgba(16, 185, 129, .05) 75%, rgba(16, 185, 129, .05) 76%, transparent 77%, transparent)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-48">
        <div className="w-full max-w-4xl mx-auto text-center space-y-8 sm:space-y-12">
          {/* Title */}
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 rounded-full bg-emerald-100/60 backdrop-blur-sm border border-emerald-200/40">
              <p className="text-sm sm:text-base font-semibold text-emerald-800">
                Innovación Territorial 2025-2035
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-600 to-blue-700">
              <p>
                Sesquilé Integra
              </p>
              <p>
                2025–2035
              </p>
            </h1>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 font-medium">
              Una plataforma para transformar la economía rural mediante
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                tecnología, educación financiera y sostenibilidad
              </span>
            </p>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Impulsamos el desarrollo integral del territorio mediante soluciones innovadoras que conectan a productores, empresarios, educadores y autoridades en un ecosistema de oportunidades compartidas.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center pt-4 sm:pt-8">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
            >
              Conoce el diagnóstico
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-emerald-700 border-emerald-300 hover:bg-emerald-50 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
            >
              Explora la propuesta
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
            >
              Únete al cambio
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-8 sm:pt-12 flex justify-center">
            <div className="animate-bounce">
              <svg
                className="w-6 h-6 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
