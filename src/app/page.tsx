'use client';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Zap, CheckCircle, ArrowRight, Sparkles, Shield, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics en Tiempo Real",
      description: "Visualiza tus métricas de negocio al instante con dashboards interactivos y actualizaciones automáticas"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Predicción Inteligente",
      description: "IA que predice tendencias y te ayuda a tomar mejores decisiones basadas en datos históricos"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Análisis de Usuarios",
      description: "Conoce el comportamiento de tus usuarios y aumenta la retención con insights accionables"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Integración Rápida",
      description: "Conecta con tus herramientas favoritas en menos de 5 minutos sin código adicional"
    }
  ];

  const benefits = [
    { icon: <Clock className="w-5 h-5" />, text: "Ahorra 10+ horas semanales en reportes" },
    { icon: <Shield className="w-5 h-5" />, text: "Datos seguros con encriptación de nivel empresarial" },
    { icon: <Sparkles className="w-5 h-5" />, text: "Insights automáticos con IA" }
  ];

  const useCases = [
    { 
      title: "E-commerce", 
      description: "Optimiza conversiones y ventas",
      metric: "+45% conversión"
    },
    { 
      title: "SaaS", 
      description: "Reduce churn y aumenta MRR",
      metric: "-30% churn"
    },
    { 
      title: "Marketing", 
      description: "Mide ROI de campañas en tiempo real",
      metric: "ROI visible 24/7"
    },
    { 
      title: "Startups", 
      description: "Toma decisiones basadas en datos",
      metric: "Decisiones 3x más rápidas"
    }
  ];

  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/mes",
      features: [
        "Hasta 10,000 eventos/mes",
        "3 dashboards personalizados",
        "Soporte por email",
        "7 días de retención de datos",
        "Exportación de reportes"
      ],
      popular: false,
      cta: "Comenzar Gratis"
    },
    {
      name: "Professional",
      price: "$99",
      period: "/mes",
      features: [
        "Hasta 100,000 eventos/mes",
        "Dashboards ilimitados",
        "Soporte prioritario 24/7",
        "90 días de retención",
        "API avanzada",
        "Alertas personalizadas",
        "Múltiples usuarios"
      ],
      popular: true,
      cta: "Prueba 14 Días Gratis"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      features: [
        "Eventos ilimitados",
        "Todo de Professional",
        "Soporte dedicado",
        "Retención ilimitada",
        "SLA garantizado",
        "Onboarding personalizado",
        "Integraciones custom"
      ],
      popular: false,
      cta: "Contactar Ventas"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/95 backdrop-blur-lg z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">DataFlow Analytics</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-300 hover:text-white transition-colors">Características</a>
              <a href="#use-cases" className="text-slate-300 hover:text-white transition-colors">Casos de Uso</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Precios</a>
              <Link href="/dashboard">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all transform hover:scale-105">
                  Ver Demo
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-950 to-pink-900/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Más de 500 empresas confían en nosotros</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Convierte Datos en
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Decisiones Inteligentes
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed">
              La plataforma de analytics que permite a startups y pymes analizar métricas de negocio en tiempo real y tomar decisiones con confianza
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/dashboard">
                <button className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25">
                  Ver Demo Interactiva 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all">
                Prueba Gratis 14 Días
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-slate-400">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="text-purple-400">{benefit.icon}</div>
                  <span className="text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Todo lo que necesitas en un solo lugar
              </h2>
              <p className="text-xl text-slate-400">
                Herramientas potentes diseñadas para equipos modernos
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-14 h-14 rounded-xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Soluciones para cada industria
            </h2>
            <p className="text-xl text-slate-400">
              Casos de uso reales con resultados medibles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/30 border border-slate-700 p-6 rounded-xl hover:bg-slate-800/50 transition-all"
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{useCase.title}</h3>
                    <p className="text-slate-400 mb-3">{useCase.description}</p>
                    <div className="inline-block bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-1">
                      <span className="text-sm font-medium text-purple-400">{useCase.metric}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Precios transparentes
            </h2>
            <p className="text-xl text-slate-400">
              Planes diseñados para crecer contigo
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border transition-all ${
                  plan.popular 
                    ? 'border-purple-500 shadow-xl shadow-purple-500/20 lg:scale-105' 
                    : 'border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                      Más Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-slate-400 mb-2">{plan.period}</span>}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3.5 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-purple-600/20 via-slate-800/50 to-pink-600/20 backdrop-blur-sm p-12 md:p-16 rounded-3xl border border-purple-500/30 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Empieza a tomar mejores decisiones hoy
              </h2>
              <p className="text-xl text-slate-300 mb-8">
                Únete a más de 500 empresas que ya confían en DataFlow Analytics
              </p>
              <Link href="/dashboard">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-xl shadow-purple-500/30">
                  Explorar Demo Interactiva
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">DataFlow Analytics</span>
            </div>
            <p className="text-slate-400 text-sm">
              © 2025 DataFlow Analytics. Proyecto de portafolio profesional.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
