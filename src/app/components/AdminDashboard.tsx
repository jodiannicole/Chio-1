import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Users, ShoppingBag, TrendingUp, TrendingDown, Star, Package, DollarSign, BarChart3, AlertTriangle, Calendar, Eye } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AdminDashboardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Order {
  orderNumber: string;
  productName: string;
  price: number;
  customerName: string;
  customerPhone: string;
  timestamp: number;
}

export function AdminDashboard({ open, onOpenChange }: AdminDashboardProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  useEffect(() => {
    if (open) {
      const savedOrders = JSON.parse(localStorage.getItem('chio_order_history') || '[]');
      setOrders(savedOrders);
    }
  }, [open]);

  const COLORS = ['#FDB913', '#FFD700', '#000000', '#666666', '#999999'];

  // Calcular estadísticas
  const totalVentas = orders.reduce((sum, order) => sum + order.price, 0);
  const totalOrdenes = orders.length;
  const clientesUnicos = new Set(orders.map(o => o.customerPhone)).size;

  // Ventas por día
  const today = new Date().setHours(0, 0, 0, 0);
  const ventasHoy = orders.filter(o => new Date(o.timestamp).setHours(0, 0, 0, 0) === today);
  const totalVentasHoy = ventasHoy.reduce((sum, order) => sum + order.price, 0);

  // Productos más vendidos
  const productCounts = orders.reduce((acc, order) => {
    acc[order.productName] = (acc[order.productName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topProducts = Object.entries(productCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  // Ventas por semana
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  const ventasPorDia = last7Days.map(date => {
    const dayStart = new Date(date).setHours(0, 0, 0, 0);
    const dayEnd = new Date(date).setHours(23, 59, 59, 999);
    const ventasDia = orders.filter(o => o.timestamp >= dayStart && o.timestamp <= dayEnd);
    return {
      dia: date.toLocaleDateString('es-PE', { weekday: 'short' }),
      ventas: ventasDia.reduce((sum, order) => sum + order.price, 0)
    };
  });

  // Clientes más activos
  const customerOrders = orders.reduce((acc, order) => {
    const key = `${order.customerName} (${order.customerPhone})`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCustomers = Object.entries(customerOrders)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
        <Dialog.Content className={`fixed inset-4 sm:inset-10 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col`}>
          <Dialog.Description className="sr-only">
            Panel de administración de CHIO Productos
          </Dialog.Description>

          {/* Header */}
          <div className="bg-black p-6 sm:p-8 flex items-center justify-between">
            <div>
              <Dialog.Title className="text-3xl font-black text-white tracking-tight">
                CHIO PRODUCTOS <span className="text-[#FDB913] font-medium hidden sm:inline">| Dashboard</span>
              </Dialog.Title>
              <p className="text-gray-400 mt-1 uppercase text-xs sm:text-sm tracking-widest">Panel de Control</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <Dialog.Close asChild>
                <button className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-md transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          {/* Tabs */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} px-6 sm:px-8`}>
            <div className="flex gap-6 overflow-x-auto">
              {[
                { id: 'overview', label: 'Resumen', icon: BarChart3 },
                { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
                { id: 'customers', label: 'Clientes', icon: Users },
                { id: 'products', label: 'Productos', icon: Package }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                    selectedTab === tab.id
                      ? 'border-[#FDB913] text-[#FDB913]'
                      : `border-transparent ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-black'}`
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-bold tracking-wide text-sm uppercase">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto flex-1 p-6 sm:p-8">
            {selectedTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg border-l-4 border-[#FDB913]`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Ventas Totales</p>
                        <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'} mt-2`}>
                          S/ {totalVentas.toFixed(2)}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-[#FDB913] rounded-full flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-black" />
                      </div>
                    </div>
                  </div>

                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg border-l-4 border-green-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Ventas Hoy</p>
                        <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'} mt-2`}>
                          S/ {totalVentasHoy.toFixed(2)}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg border-l-4 border-blue-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Pedidos</p>
                        <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'} mt-2`}>
                          {totalOrdenes}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg border-l-4 border-purple-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Clientes</p>
                        <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'} mt-2`}>
                          {clientesUnicos}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gráficos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Ventas por Día */}
                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-4`}>
                      Ventas Últimos 7 Días
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={ventasPorDia}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                        <XAxis dataKey="dia" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                        <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                            border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                            borderRadius: '8px'
                          }}
                        />
                        <Line type="monotone" dataKey="ventas" stroke="#FDB913" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Productos Más Vendidos */}
                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-4`}>
                      Top 5 Productos
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={topProducts}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                        <XAxis dataKey="name" stroke={darkMode ? '#9ca3af' : '#6b7280'} angle={-45} textAnchor="end" height={100} />
                        <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                            border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                            borderRadius: '8px'
                          }}
                        />
                        <Bar dataKey="count" fill="#FDB913" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Clientes Más Activos */}
                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-4`}>
                    Clientes Más Activos
                  </h3>
                  <div className="space-y-3">
                    {topCustomers.map(([customer, count], index) => (
                      <div key={customer} className={`flex items-center justify-between p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white`}
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}>
                            {index + 1}
                          </div>
                          <span className={`${darkMode ? 'text-white' : 'text-black'} font-semibold`}>{customer}</span>
                        </div>
                        <span className="bg-[#FDB913] text-black px-4 py-2 rounded-full font-bold">
                          {count} pedidos
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'orders' && (
              <div className="space-y-4">
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                  Historial Completo de Pedidos
                </h3>
                {orders.length === 0 ? (
                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-12 text-center shadow-lg`}>
                    <ShoppingBag className={`w-16 h-16 ${darkMode ? 'text-gray-600' : 'text-gray-400'} mx-auto mb-4`} />
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-lg`}>
                      No hay pedidos registrados aún
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {orders.sort((a, b) => b.timestamp - a.timestamp).map((order, index) => (
                      <div key={index} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <span className="bg-[#FDB913] text-black px-3 py-1 rounded-full text-sm font-bold">
                                {order.orderNumber}
                              </span>
                              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                {new Date(order.timestamp).toLocaleString('es-PE')}
                              </span>
                            </div>
                            <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-black'} mb-2`}>
                              {order.productName}
                            </h4>
                            <div className="flex items-center gap-4">
                              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                👤 {order.customerName}
                              </span>
                              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                📱 {order.customerPhone}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-[#FDB913]">
                              S/ {order.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'customers' && (
              <div className="space-y-4">
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                  Base de Clientes ({clientesUnicos})
                </h3>
                <div className="grid gap-4">
                  {Array.from(new Set(orders.map(o => `${o.customerName}|${o.customerPhone}`))).map(customer => {
                    const [name, phone] = customer.split('|');
                    const customerOrders = orders.filter(o => o.customerPhone === phone);
                    const totalSpent = customerOrders.reduce((sum, o) => sum + o.price, 0);

                    return (
                      <div key={customer} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>{name}</h4>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>📱 {phone}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-[#FDB913]">S/ {totalSpent.toFixed(2)}</p>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                              {customerOrders.length} pedidos
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedTab === 'products' && (
              <div className="space-y-4">
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                  Estadísticas de Productos
                </h3>
                <div className="grid gap-4">
                  {Object.entries(productCounts)
                    .sort(([, a], [, b]) => b - a)
                    .map(([product, count]) => {
                      const productOrders = orders.filter(o => o.productName === product);
                      const revenue = productOrders.reduce((sum, o) => sum + o.price, 0);

                      return (
                        <div key={product} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-black'}`}>{product}</h4>
                              <div className="flex items-center gap-4 mt-2">
                                <span className="bg-[#FDB913] text-black px-3 py-1 rounded-full text-sm font-bold">
                                  {count} vendidos
                                </span>
                                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                  Ingresos: S/ {revenue.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
