import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'

// Webhook do Mercado Pago para atualizar status de pagamentos
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verificar tipo de notificação
    if (body.type !== 'payment') {
      return NextResponse.json({ received: true })
    }

    const paymentId = body.data?.id

    if (!paymentId) {
      return NextResponse.json({ error: 'Payment ID not found' }, { status: 400 })
    }

    // Buscar detalhes do pagamento no Mercado Pago
    const mpResponse = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
        },
      }
    )

    if (!mpResponse.ok) {
      console.error('Erro ao buscar pagamento:', await mpResponse.text())
      return NextResponse.json({ error: 'Failed to fetch payment' }, { status: 500 })
    }

    const payment = await mpResponse.json()

    // Mapear status do Mercado Pago para nosso sistema
    const statusMap: Record<string, { payment_status: string; order_status: string }> = {
      approved: { payment_status: 'approved', order_status: 'paid' },
      pending: { payment_status: 'pending', order_status: 'pending' },
      in_process: { payment_status: 'pending', order_status: 'pending' },
      rejected: { payment_status: 'rejected', order_status: 'cancelled' },
      refunded: { payment_status: 'refunded', order_status: 'refunded' },
      cancelled: { payment_status: 'rejected', order_status: 'cancelled' },
    }

    const newStatus = statusMap[payment.status] || {
      payment_status: 'pending',
      order_status: 'pending',
    }

    // Atualizar pedido no banco de dados
    const supabase = await createAdminClient()

    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: newStatus.payment_status,
        status: newStatus.order_status,
        payment_id: paymentId.toString(),
        updated_at: new Date().toISOString(),
      })
      .eq('payment_id', payment.external_reference)

    if (error) {
      console.error('Erro ao atualizar pedido:', error)
      return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
    }

    // Se pagamento aprovado, processar pedido (enviar para fornecedor, etc)
    if (payment.status === 'approved') {
      // TODO: Implementar lógica de envio para fornecedor
      // await processApprovedOrder(payment.external_reference)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Verificar assinatura do webhook (opcional, mas recomendado)
function verifyWebhookSignature(request: NextRequest, body: string): boolean {
  // Implementar verificação de assinatura do Mercado Pago
  // https://www.mercadopago.com.br/developers/pt/docs/notifications/webhooks/authentication
  return true
}
