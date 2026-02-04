'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react'
import { formatCurrency } from '@/lib/utils/format'

// Dados mock
const products = [
  {
    id: '1',
    name: 'Vestido Midi Cetim',
    sku: 'VES001',
    price: 299.90,
    stock: 15,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80',
    category: 'Vestidos',
  },
  {
    id: '2',
    name: 'Blazer Oversized',
    sku: 'BLA001',
    price: 459.90,
    stock: 8,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80',
    category: 'Casacos',
  },
  {
    id: '3',
    name: 'Calça Wide Leg',
    sku: 'CAL001',
    price: 249.90,
    stock: 0,
    status: 'out_of_stock',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=200&q=80',
    category: 'Calças',
  },
  {
    id: '4',
    name: 'Camisa Linho',
    sku: 'CAM001',
    price: 199.90,
    stock: 20,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&q=80',
    category: 'Camisas',
  },
]

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([])
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id))
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl tracking-wider">Produtos</h1>
          <p className="text-sm text-muted-foreground mt-1">{products.length} produtos cadastrados</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2 bg-foreground text-background
                   text-xs tracking-wider hover:bg-foreground/90 transition-colors"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          NOVO PRODUTO
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome ou SKU..."
            className="w-full pl-10 pr-4 py-2 border border-border text-sm
                     focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border text-xs tracking-wider hover:border-foreground transition-colors">
          <Filter className="h-4 w-4" strokeWidth={1.5} />
          FILTROS
        </button>
      </div>

      {/* Tabela */}
      <div className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr className="border-b border-border">
                <th className="p-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">PRODUTO</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">SKU</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">CATEGORIA</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">PREÇO</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">ESTOQUE</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium">STATUS</th>
                <th className="p-4 text-left text-xs tracking-wider font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleSelect(product.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-16 bg-muted flex-shrink-0">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="text-sm">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-mono text-muted-foreground">{product.sku}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground">{product.category}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{formatCurrency(product.price)}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm ${product.stock === 0 ? 'text-red-600' : product.stock <= 5 ? 'text-yellow-600' : ''}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-block px-2 py-1 text-xs tracking-wider ${
                      product.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.status === 'active' ? 'ATIVO' : 'ESGOTADO'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="p-2 hover:bg-muted rounded transition-colors"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                      <Link
                        href={`/product/${product.sku.toLowerCase()}`}
                        target="_blank"
                        className="p-2 hover:bg-muted rounded transition-colors"
                        title="Ver na loja"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                      <button
                        className="p-2 hover:bg-muted rounded transition-colors text-red-600"
                        title="Excluir"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nenhum produto encontrado
        </div>
      )}
    </div>
  )
}
