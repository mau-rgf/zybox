'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart-store'
import { formatCurrency } from '@/lib/utils/format'

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore()
  const subtotal = getSubtotal()

  if (items.length === 0) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16">
        <h1 className="text-xl tracking-wider mb-4">SEU CESTO ESTÁ VAZIO</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Descubra nossos produtos e adicione ao cesto
        </p>
        <Link
          href="/"
          className="px-8 py-3 bg-foreground text-background text-xs tracking-wider
                   hover:bg-foreground/90 transition-colors"
        >
          CONTINUAR COMPRANDO
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <div className="px-4 md:px-8 lg:px-12 py-8">
        <h1 className="text-xl tracking-wider mb-8">
          CESTO ({items.length} {items.length === 1 ? 'ARTIGO' : 'ARTIGOS'})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Lista de produtos */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-border">
                {/* Imagem */}
                <Link href={`/product/${item.product.slug}`} className="relative w-24 md:w-32 aspect-[3/4] flex-shrink-0">
                  {item.product.images?.[0] ? (
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-muted" />
                  )}
                </Link>

                {/* Info */}
                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="text-sm tracking-wider uppercase hover:underline"
                      >
                        {item.product.name}
                      </Link>
                      {item.variant && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Tamanho: {item.variant.attributes?.size}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.product_id, item.variant_id)}
                      className="p-1 hover:opacity-60 transition-opacity"
                      aria-label="Remover"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="mt-auto pt-4 flex items-end justify-between">
                    {/* Quantidade */}
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => updateQuantity(item.product_id, item.quantity - 1, item.variant_id)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Minus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                      <span className="px-4 text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product_id, item.quantity + 1, item.variant_id)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Plus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>

                    {/* Preço */}
                    <span className="text-sm tracking-wider">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Resumo */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="bg-muted/30 p-6">
              <h2 className="text-sm tracking-wider mb-6">RESUMO DO PEDIDO</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envio</span>
                  <span className="text-xs">Calculado no checkout</span>
                </div>
              </div>

              <div className="border-t border-border mt-6 pt-6">
                <div className="flex justify-between text-sm tracking-wider mb-6">
                  <span>TOTAL</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-foreground text-background
                           text-xs tracking-wider hover:bg-foreground/90 transition-colors"
                >
                  FINALIZAR COMPRA
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                Parcelamento em até 12x sem juros
              </p>
            </div>

            <Link
              href="/"
              className="block text-center text-xs tracking-wider mt-4 hover:underline"
            >
              CONTINUAR COMPRANDO
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
