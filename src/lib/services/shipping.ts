// Serviço de integração com Melhor Envio

interface ShippingQuoteParams {
  from: {
    postal_code: string
  }
  to: {
    postal_code: string
  }
  products: Array<{
    id: string
    width: number
    height: number
    length: number
    weight: number
    quantity: number
  }>
}

interface ShippingQuote {
  id: number
  name: string
  company: {
    id: number
    name: string
    picture: string
  }
  price: string
  custom_price: string
  discount: string
  currency: string
  delivery_time: number
  delivery_range: {
    min: number
    max: number
  }
  custom_delivery_time: number
  custom_delivery_range: {
    min: number
    max: number
  }
  packages: Array<{
    price: string
    discount: string
    format: string
    dimensions: {
      height: number
      width: number
      length: number
    }
    weight: string
    insurance_value: string
  }>
  error?: string
}

const MELHOR_ENVIO_API = process.env.MELHOR_ENVIO_SANDBOX === 'true'
  ? 'https://sandbox.melhorenvio.com.br/api/v2'
  : 'https://melhorenvio.com.br/api/v2'

export async function getShippingQuotes(params: ShippingQuoteParams): Promise<ShippingQuote[]> {
  const response = await fetch(`${MELHOR_ENVIO_API}/me/shipment/calculate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${process.env.MELHOR_ENVIO_TOKEN}`,
    },
    body: JSON.stringify(params),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Melhor Envio error:', error)
    throw new Error('Failed to get shipping quotes')
  }

  const quotes = await response.json()

  // Filtrar apenas cotações válidas (sem erro)
  return quotes.filter((quote: ShippingQuote) => !quote.error)
}

export async function createShipment(orderId: string, quoteId: number): Promise<any> {
  // Implementar criação de envio no Melhor Envio
  // Isso seria usado quando o pedido for enviado
  throw new Error('Not implemented')
}

export async function generateLabel(shipmentId: string): Promise<any> {
  // Implementar geração de etiqueta
  throw new Error('Not implemented')
}

export async function trackShipment(trackingCode: string): Promise<any> {
  // Implementar rastreamento
  const response = await fetch(`${MELHOR_ENVIO_API}/me/shipment/tracking`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${process.env.MELHOR_ENVIO_TOKEN}`,
    },
    body: JSON.stringify({
      orders: [trackingCode],
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to track shipment')
  }

  return response.json()
}

// CEP do remetente (configurável)
export const SENDER_POSTAL_CODE = '01310100' // SP - Centro

// Função auxiliar para calcular frete simplificado (para demonstração)
export function calculateSimpleShipping(
  postalCode: string,
  subtotal: number
): Array<{ id: string; name: string; price: number; days: string }> {
  // Frete grátis acima de R$ 299
  const freeShippingThreshold = 299

  const options = [
    {
      id: 'pac',
      name: 'PAC',
      price: 19.90,
      days: '8-12 dias úteis',
    },
    {
      id: 'sedex',
      name: 'SEDEX',
      price: 34.90,
      days: '3-5 dias úteis',
    },
  ]

  // Adicionar frete grátis se elegível
  if (subtotal >= freeShippingThreshold) {
    options.unshift({
      id: 'free',
      name: 'Frete Grátis',
      price: 0,
      days: '10-15 dias úteis',
    })
  }

  return options
}
