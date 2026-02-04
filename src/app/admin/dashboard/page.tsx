import { DollarSign, ShoppingCart, Package, Users, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

// Dados mock para demonstração
const stats = [
  {
    name: 'Vendas Hoje',
    value: 'R$ 4.589,00',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
  },
  {
    name: 'Pedidos Hoje',
    value: '23',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
  },
  {
    name: 'Produtos Ativos',
    value: '156',
    change: '+3',
    trend: 'up',
    icon: Package,
  },
  {
    name: 'Novos Clientes',
    value: '12',
    change: '-2.1%',
    trend: 'down',
    icon: Users,
  },
]

const recentOrders = [
  { id: '12345', customer: 'Maria Silva', total: 'R$ 459,90', status: 'Pago', date: '04/02/2025' },
  { id: '12344', customer: 'João Santos', total: 'R$ 189,90', status: 'Enviado', date: '04/02/2025' },
  { id: '12343', customer: 'Ana Costa', total: 'R$ 329,90', status: 'Pendente', date: '03/02/2025' },
  { id: '12342', customer: 'Pedro Lima', total: 'R$ 599,90', status: 'Entregue', date: '03/02/2025' },
  { id: '12341', customer: 'Carla Souza', total: 'R$ 249,90', status: 'Pago', date: '03/02/2025' },
]

const topProducts = [
  { name: 'Vestido Midi Cetim', sales: 45, revenue: 'R$ 13.495,50' },
  { name: 'Blazer Oversized', sales: 32, revenue: 'R$ 14.716,80' },
  { name: 'Calça Wide Leg', sales: 28, revenue: 'R$ 6.997,20' },
  { name: 'Camisa Linho', sales: 25, revenue: 'R$ 4.997,50' },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl tracking-wider">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Visão geral da sua loja</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-background border border-border p-6">
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                <span className={`flex items-center text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-light mt-4">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.name}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pedidos recentes */}
        <div className="bg-background border border-border">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-sm tracking-wider">PEDIDOS RECENTES</h2>
            <Link
              href="/admin/orders"
              className="text-xs tracking-wider hover:opacity-60 transition-opacity flex items-center gap-1"
            >
              Ver todos
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-mono">#{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{order.total}</p>
                  <p className={`text-xs ${
                    order.status === 'Pago' ? 'text-green-600' :
                    order.status === 'Pendente' ? 'text-yellow-600' :
                    order.status === 'Enviado' ? 'text-blue-600' :
                    'text-muted-foreground'
                  }`}>
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Produtos mais vendidos */}
        <div className="bg-background border border-border">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-sm tracking-wider">MAIS VENDIDOS</h2>
            <Link
              href="/admin/products"
              className="text-xs tracking-wider hover:opacity-60 transition-opacity flex items-center gap-1"
            >
              Ver todos
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-6">{index + 1}.</span>
                  <p className="text-sm">{product.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{product.revenue}</p>
                  <p className="text-xs text-muted-foreground">{product.sales} vendidos</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          href="/admin/products/new"
          className="p-4 border border-border hover:border-foreground text-center transition-colors"
        >
          <Package className="h-6 w-6 mx-auto mb-2" strokeWidth={1.5} />
          <span className="text-xs tracking-wider">Novo Produto</span>
        </Link>
        <Link
          href="/admin/orders"
          className="p-4 border border-border hover:border-foreground text-center transition-colors"
        >
          <ShoppingCart className="h-6 w-6 mx-auto mb-2" strokeWidth={1.5} />
          <span className="text-xs tracking-wider">Ver Pedidos</span>
        </Link>
        <Link
          href="/admin/categories"
          className="p-4 border border-border hover:border-foreground text-center transition-colors"
        >
          <Package className="h-6 w-6 mx-auto mb-2" strokeWidth={1.5} />
          <span className="text-xs tracking-wider">Categorias</span>
        </Link>
        <Link
          href="/admin/settings"
          className="p-4 border border-border hover:border-foreground text-center transition-colors"
        >
          <Package className="h-6 w-6 mx-auto mb-2" strokeWidth={1.5} />
          <span className="text-xs tracking-wider">Configurações</span>
        </Link>
      </div>
    </div>
  )
}
