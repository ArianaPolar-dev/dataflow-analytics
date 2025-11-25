'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUp, ArrowDown, BarChart3, Calendar, Download, Filter, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const salesData = [
    { name: 'Lun', ventas: 4200, objetivo: 4000, anterior: 3800 },
    { name: 'Mar', ventas: 3800, objetivo: 4000, anterior: 3600 },
    { name: 'Mié', ventas: 5100, objetivo: 4000, anterior: 4200 },
    { name: 'Jue', ventas: 4600, objetivo: 4000, anterior: 4100 },
    { name: 'Vie', ventas: 6200, objetivo: 4000, anterior: 5200 },
    { name: 'Sáb', ventas: 7100, objetivo: 4000, anterior: 6300 },
    { name: 'Dom', ventas: 5900, objetivo: 4000, anterior: 5100 }
  ];

  const activeUsersData = [
    { time: '00:00', usuarios: 120 },
    { time: '04:00', usuarios: 85 },
    { time: '08:00', usuarios: 240 },
    { time: '12:00', usuarios: 380 },
    { time: '16:00', usuarios: 450 },
    { time: '20:00', usuarios: 320 },
    { time: '23:59', usuarios: 180 }
  ];

  const conversionData = [
    { etapa: 'Visitas', valor: 10000, porcentaje: 100 },
    { etapa: 'Registro', valor: 3500, porcentaje: 35 },
    { etapa: 'Trial', valor: 1200, porcentaje: 12 },
    { etapa: 'Pago', valor: 420, porcentaje: 4.2 }
  ];

  const trafficSourceData = [
    { name: 'Orgánico', value: 42, color: '#8b5cf6' },
    { name: 'Directo', value: 28, color: '#ec4899' },
    { name: 'Social', value: 18, color: '#06b6d4' },
    { name: 'Referidos', value: 12, color: '#10b981' }
  ];

  const kpis = [
    {
      title: "Ingresos Totales",
      value: "$36,840",
      change: "+12.5%",
      positive: true,
      icon: <DollarSign className="w-6 h-6" />,
      trend: "vs. semana anterior"
    },
    {
      title: "Usuarios Activos",
      value: "2,847",
      change: "+8.2%",
      positive: true,
      icon: <Users className="w-6 h-6" />,
      trend: "últimas 24 horas"
    },
    {
      title: "Tasa de Conversión",
      value: "4.2%",
      change: "-0.3%",
      positive: false,
      icon: <ShoppingCart className="w-6 h-6" />,
      trend: "del mes"
    },
    {
      title: "Crecimiento MRR",
      value: "+$2,140",
      change: "+18.7%",
      positive: true,
      icon: <TrendingUp className="w-6 h-6" />,
      trend: "mensual recurrente"
    }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-purple-500/50 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ${entry.value?.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="bg-slate-900/95 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white block">DataFlow Analytics</span>
                <span className="text-xs text-slate-400">Dashboard Demo</span>
              </div>
            </div>
            <Link href="/">
              <button className="text-slate-300 hover:text-white transition-colors flex items-center gap-2">
                ← Volver al Home
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Panel de Control
              </h1>
              <p className="text-slate-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Actualizado hace 2 minutos
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex gap-2">
                {['7d', '30d', '90d'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      timeRange === range
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {range === '7d' ? '7 días' : range === '30d' ? '30 días' : '90 días'}
                  </button>
                ))}
              </div>
              
              <button 
                onClick={handleRefresh}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all"
              >
                <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all">
                <Download className="w-4 h-4" />
                Exportar
              </button>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AnimatePresence>
            {kpis.map((kpi, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-3 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                    {kpi.icon}
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold ${
                    kpi.positive 
                      ? 'bg-green-500/10 text-green-400' 
                      : 'bg-red-500/10 text-red-400'
                  }`}>
                    {kpi.positive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-slate-400 text-sm mb-1">{kpi.title}</p>
                <p className="text-3xl font-bold text-white mb-1">{kpi.value}</p>
                <p className="text-xs text-slate-500">{kpi.trend}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Sales Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Ventas Diarias</h3>
                <p className="text-sm text-slate-400">Comparación con periodo anterior</p>
              </div>
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <Filter className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="ventas" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorVentas)" 
                />
                <Line 
                  type="monotone" 
                  dataKey="objetivo" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  strokeDasharray="5 5" 
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Active Users Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Usuarios Activos</h3>
                <p className="text-sm text-slate-400">Distribución por hora (hoy)</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={activeUsersData}>
                <defs>
                  <linearGradient id="colorUsuarios" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="usuarios" 
                  stroke="#ec4899" 
                  strokeWidth={3} 
                  dot={{ fill: '#ec4899', r: 4 }}
                  activeDot={{ r: 6 }}
                  fill="url(#colorUsuarios)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversion Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800"
          >
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-1">Embudo de Conversión</h3>
              <p className="text-sm text-slate-400">Del total de visitantes</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis 
                  type="number" 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  dataKey="etapa" 
                  type="category" 
                  stroke="#64748b" 
                  width={100}
                  style={{ fontSize: '14px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="valor" 
                  fill="url(#barGradient)" 
                  radius={[0, 8, 8, 0]}
                  label={{ position: 'right', fill: '#94a3b8', fontSize: 12 }}
                >
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Traffic Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800"
          >
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-1">Fuentes de Tráfico</h3>
              <p className="text-sm text-slate-400">Distribución actual</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={trafficSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {trafficSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 mt-4">
              {trafficSourceData.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: source.color }}
                    />
                    <span className="text-sm text-slate-300">{source.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">{source.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
