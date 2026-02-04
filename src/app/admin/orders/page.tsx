'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Filter, Eye, Package } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils/format'

// Dados mock
const orders = [
  {
    id: '12345',
    customer: { name: 'Maria Silva', email: 'maria@email.com' },
    total: 459.90,
    status: 'paid',
    payment_status: 'approved',
    payment_method: 'pix',
    items_count: 2,
    created_at: '2025-02-04T14:30:00Z',
  },
  {
    id: '12344',
    customer: { name: 'João Santos', email: 'joao@email.com' },
    total: 189.90,
    status: 'shipped',
    payment_status: 'approved',
    payment_method: 'credit_card',
    items_count: 1,
    created_at: '2025-02-04T10:15:00Z',
  },
  {
    id: '12343',
    customer: { name: 'Ana Costa', email: 'ana@email.com' },
    total: 329.90,
    status: 'pending',
    payment_status: 'pending',
    payment_method: 'boleto',
    items_count: 3,
    created_at: '2025-02-03T18:45:00Z',
  },
  {
    id: '12342',
    customer: { name: 'Pedro Lima', email: 'pedro@email.com' },
    total: 599.90,
    status: 'delivered',
    payment_status: 'approved',
    payment_method: 'credit_card',
    items_count: 2,
    created_at: '2025-02-03T09:00:00Z',
  },
]

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: 'PENDENTE', color: 'bg-yellow-100 text-yellow-700' },
  paid: { label: 'PAGO', color: 'bg-green-100 text-green-700' },
  processing: { label: 'PROCESSANDO', color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'ENVIADO', color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'ENTREGUE', color: 'bg-gray-100 text-gray-700' },
  cancelled: { label: 'CANCELADO', color: 'bg-red-100 text-red-700' },
}

const paymentMethodLabels: Record<string, string> = {
  pix: 'PIX',
  credit_card: 'Cartão',
  boleto: 'Boleto',
}

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.includes(searchQuery) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || order.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl tracking-wider">Pedidos</h1>
        <p className="text-sm text-muted-foreground mt-1">{orders.length} pedidos no total</p>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por número, cliente ou e-mail..."
            className="w-full pl-10 pr-4 py-2 border border-border text-sm
                     focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-border text-sm
                   focus:outline-none focus:border-foreground transition-colors"
        >
          <option value="all">Todos os status</option>
          <option value="pending">Pendente</option>
          <option value="paid">Pago</option>
          <option value="processing">Processando</option>
          <option value="shipped">Enviado</option>
          <option value="delivered">Entregue</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>

      {/* Tabela */}
      <div className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr className="border-b border-border">
                <th className="p-4 text-left text-xs tracking-wider font-medium">PEDIDO</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">CLIENTE</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">DATA</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">PAGAMENTO</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">TOTAL</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">STATUS</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <span className="text-sm font-mono">#{order.id}</span>
                    <p className="text-xs text-muted-foreground">{order.items_count} itens</p>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{order.customer.name}</span>
                    <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{formatDate(order.created_at)}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{paymentMethodLabels[order.payment_method]}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium">{formatCurrency(order.total)}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-block px-2 py-1 text-xs tracking-wider ${statusLabels[order.status].color}`}>
                      {statusLabels[order.status].label}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="p-2 hover:bg-muted rounded transition-colors"
                        title="Ver detalhes"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                      {order.status === 'paid' && (
                        <button
                          className="p-2 hover:bg-muted rounded transition-colors"
                          title="Marcar como enviado"
                        >
                          <Package className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nenhum pedido encontrado
        </div>
      )}
    </div>
  )
}
