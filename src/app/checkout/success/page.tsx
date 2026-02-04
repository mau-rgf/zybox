import Link from 'next/link'
import { CheckCircle, Package, Mail } from 'lucide-react'

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { order?: string }
}) {
  const orderId = searchParams.order || '000000'

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="h-16 w-16 text-green-500" strokeWidth={1.5} />
        </div>

        <h1 className="text-2xl tracking-wider mb-4">PEDIDO CONFIRMADO</h1>

        <p className="text-muted-foreground mb-2">
          Obrigado pela sua compra!
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Número do pedido: <span className="font-mono font-medium text-foreground">#{orderId}</span>
        </p>

        <div className="bg-muted/30 p-6 mb-8 text-left space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-medium">Confirmação por e-mail</p>
              <p className="text-xs text-muted-foreground">
                Você receberá um e-mail com os detalhes do pedido
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Package className="h-5 w-5 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-medium">Acompanhe seu pedido</p>
              <p className="text-xs text-muted-foreground">
                Enviaremos atualizações sobre o status da entrega
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/account/orders"
            className="block w-full py-3 bg-foreground text-background text-xs tracking-wider
                     hover:bg-foreground/90 transition-colors"
          >
            VER MEUS PEDIDOS
          </Link>

          <Link
            href="/"
            className="block w-full py-3 border border-foreground text-xs tracking-wider
                     hover:bg-foreground hover:text-background transition-colors"
          >
            CONTINUAR COMPRANDO
          </Link>
        </div>
      </div>
    </main>
  )
}
