// Serviço de integração com Mercado Pago

interface CreatePaymentParams {
  orderId: string
  amount: number
  description: string
  customer: {
    email: string
    name: string
    cpf: string
  }
  paymentMethod: 'pix' | 'credit_card' | 'boleto'
  cardToken?: string
  installments?: number
}

interface PaymentResponse {
  id: string
  status: string
  status_detail: string
  point_of_interaction?: {
    transaction_data: {
      qr_code: string
      qr_code_base64: string
      ticket_url: string
    }
  }
  transaction_details?: {
    external_resource_url?: string
  }
}

export async function createPayment(params: CreatePaymentParams): Promise<PaymentResponse> {
  const { orderId, amount, description, customer, paymentMethod, cardToken, installments } = params

  const paymentData: any = {
    transaction_amount: amount,
    description,
    external_reference: orderId,
    payer: {
      email: customer.email,
      first_name: customer.name.split(' ')[0],
      last_name: customer.name.split(' ').slice(1).join(' '),
      identification: {
        type: 'CPF',
        number: customer.cpf.replace(/\D/g, ''),
      },
    },
    notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/mercadopago`,
  }

  // Configurar método de pagamento
  switch (paymentMethod) {
    case 'pix':
      paymentData.payment_method_id = 'pix'
      break

    case 'credit_card':
      if (!cardToken) throw new Error('Card token is required')
      paymentData.token = cardToken
      paymentData.installments = installments || 1
      paymentData.payment_method_id = 'master' // Será detectado automaticamente
      break

    case 'boleto':
      paymentData.payment_method_id = 'bolbradesco'
      break
  }

  const response = await fetch('https://api.mercadopago.com/v1/payments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
      'X-Idempotency-Key': orderId,
    },
    body: JSON.stringify(paymentData),
  })

  if (!response.ok) {
    const error = await response.json()
    console.error('Mercado Pago error:', error)
    throw new Error(error.message || 'Failed to create payment')
  }

  return response.json()
}

export async function getPayment(paymentId: string): Promise<PaymentResponse> {
  const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
    headers: {
      Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to get payment')
  }

  return response.json()
}

export async function refundPayment(paymentId: string, amount?: number): Promise<any> {
  const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}/refunds`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
    },
    body: JSON.stringify(amount ? { amount } : {}),
  })

  if (!response.ok) {
    throw new Error('Failed to refund payment')
  }

  return response.json()
}
