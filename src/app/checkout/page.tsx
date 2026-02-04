'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronLeft, CreditCard, QrCode, Barcode, Truck, Lock } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart-store'
import { formatCurrency, formatCEP } from '@/lib/utils/format'

type PaymentMethod = 'pix' | 'credit_card' | 'boleto'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, clearCart } = useCartStore()
  const subtotal = getSubtotal()

  const [step, setStep] = useState(1) // 1: Dados, 2: Entrega, 3: Pagamento
  const [loading, setLoading] = useState(false)

  // Dados do formulário
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cpf: '',
    phone: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
  })

  const [shippingOption, setShippingOption] = useState<string>('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')

  // Opções de frete mock
  const shippingOptions = [
    { id: 'pac', name: 'PAC', price: 19.90, days: '8-12 dias úteis' },
    { id: 'sedex', name: 'SEDEX', price: 34.90, days: '3-5 dias úteis' },
    { id: 'free', name: 'Frete Grátis', price: 0, days: '10-15 dias úteis', minOrder: 299 },
  ]

  const selectedShipping = shippingOptions.find(s => s.id === shippingOption)
  const shippingCost = selectedShipping?.price || 0
  const total = subtotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCEPSearch = async () => {
    const cep = formData.cep.replace(/\D/g, '')
    if (cep.length !== 8) return

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
      const data = await response.json()
      if (!data.erro) {
        setFormData(prev => ({
          ...prev,
          street: data.logradouro,
          neighborhood: data.bairro,
          city: data.localidade,
          state: data.uf,
        }))
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)

    // Simular processamento do pedido
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Criar pedido no backend
    // const order = await createOrder(...)

    clearCart()
    router.push('/checkout/success?order=123456')
  }

  if (items.length === 0) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16">
        <h1 className="text-xl tracking-wider mb-4">SEU CESTO ESTÁ VAZIO</h1>
        <Link
          href="/"
          className="px-8 py-3 bg-foreground text-background text-xs tracking-wider
                   hover:bg-foreground/90 transition-colors"
        >
          IR PARA A LOJA
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-muted/20">
      {/* Header do checkout */}
      <div className="bg-background border-b border-border">
        <div className="px-4 md:px-8 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <Link href="/cart" className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity">
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">Voltar ao cesto</span>
            </Link>
            <span className="text-lg tracking-wider font-light">CHECKOUT</span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Lock className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">Pagamento seguro</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8 lg:px-12 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-3 space-y-8">
            {/* Step 1: Dados pessoais */}
            <section className="bg-background p-6">
              <h2 className="text-sm tracking-wider mb-6">1. DADOS PESSOAIS</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E-MAIL"
                    className="w-full bg-transparent border border-border px-4 py-3
                             text-sm tracking-wider placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground transition-colors"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="NOME COMPLETO"
                    className="w-full bg-transparent border border-border px-4 py-3
                             text-sm tracking-wider placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground transition-colors"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="cpf"
                  value={formData.cpf}
                  onChange={handleInputChange}
                  placeholder="CPF"
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider placeholder:text-muted-foreground
                           focus:outline-none focus:border-foreground transition-colors"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="TELEFONE"
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider placeholder:text-muted-foreground
                           focus:outline-none focus:border-foreground transition-colors"
                  required
                />
              </div>
            </section>

            {/* Step 2: Endereço */}
            <section className="bg-background p-6">
              <h2 className="text-sm tracking-wider mb-6">2. ENDEREÇO DE ENTREGA</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <input
                    type="text"
                    name="cep"
                    value={formData.cep}
                    onChange={handleInputChange}
                    onBlur={handleCEPSearch}
                    placeholder="CEP"
                    className="w-full bg-transparent border border-border px-4 py-3
                             text-sm tracking-wider placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground transition-colors"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="RUA"
                    className="w-full bg-transparent border border-border px-4 py-3
                             text-sm tracking-wider placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground transition-colors"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="number"
                  value={formData.number}
                  onChange={handleInputChange}
                  placeholder="NÚMERO"
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider placeholder:text-muted-foreground
                           focus:outline-none focus:border-foreground transition-colors"
                  required
                />
                <div className="md:col-span-2">
                  <input
                    type="text"
                    name="complement"
                    value={formData.complement}
                    onChange={handleInputChange}
                    placeholder="COMPLEMENTO (OPCIONAL)"
                    className="w-full bg-transparent border border-border px-4 py-3
                             text-sm tracking-wider placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
                <input
                  type="text"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleInputChange}
                  placeholder="BAIRRO"
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider placeholder:text-muted-foreground
                           focus:outline-none focus:border-foreground transition-colors"
                  required
                />
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="CIDADE"
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider placeholder:text-muted-foreground
                           focus:outline-none focus:border-foreground transition-colors"
                  required
                />
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-border px-4 py-3
                           text-sm tracking-wider focus:outline-none focus:border-foreground transition-colors"
                  required
                >
                  <option value="">ESTADO</option>
                  <option value="AC">AC</option>
                  <option value="AL">AL</option>
                  <option value="AP">AP</option>
                  <option value="AM">AM</option>
                  <option value="BA">BA</option>
                  <option value="CE">CE</option>
                  <option value="DF">DF</option>
                  <option value="ES">ES</option>
                  <option value="GO">GO</option>
                  <option value="MA">MA</option>
                  <option value="MT">MT</option>
                  <option value="MS">MS</option>
                  <option value="MG">MG</option>
                  <option value="PA">PA</option>
                  <option value="PB">PB</option>
                  <option value="PR">PR</option>
                  <option value="PE">PE</option>
                  <option value="PI">PI</option>
                  <option value="RJ">RJ</option>
                  <option value="RN">RN</option>
                  <option value="RS">RS</option>
                  <option value="RO">RO</option>
                  <option value="RR">RR</option>
                  <option value="SC">SC</option>
                  <option value="SP">SP</option>
                  <option value="SE">SE</option>
                  <option value="TO">TO</option>
                </select>
              </div>

              {/* Opções de frete */}
              {formData.cep && (
                <div className="mt-6 pt-6 border-t border-border">
                  <h3 className="text-xs tracking-wider mb-4">OPÇÕES DE ENVIO</h3>
                  <div className="space-y-3">
                    {shippingOptions.map((option) => (
                      <label
                        key={option.id}
                        className={`flex items-center justify-between p-4 border cursor-pointer transition-colors
                                  ${shippingOption === option.id ? 'border-foreground' : 'border-border hover:border-foreground/50'}
                                  ${option.minOrder && subtotal < option.minOrder ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={option.id}
                            checked={shippingOption === option.id}
                            onChange={() => setShippingOption(option.id)}
                            disabled={option.minOrder && subtotal < option.minOrder}
                            className="sr-only"
                          />
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
                                        ${shippingOption === option.id ? 'border-foreground' : 'border-border'}`}>
                            {shippingOption === option.id && (
                              <div className="w-2 h-2 rounded-full bg-foreground" />
                            )}
                          </div>
                          <div>
                            <span className="text-sm">{option.name}</span>
                            <span className="text-xs text-muted-foreground ml-2">{option.days}</span>
                            {option.minOrder && subtotal < option.minOrder && (
                              <p className="text-xs text-muted-foreground">
                                Disponível para pedidos acima de {formatCurrency(option.minOrder)}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="text-sm">
                          {option.price === 0 ? 'GRÁTIS' : formatCurrency(option.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Step 3: Pagamento */}
            <section className="bg-background p-6">
              <h2 className="text-sm tracking-wider mb-6">3. FORMA DE PAGAMENTO</h2>

              <div className="space-y-3">
                {/* PIX */}
                <label
                  className={`flex items-center justify-between p-4 border cursor-pointer transition-colors
                            ${paymentMethod === 'pix' ? 'border-foreground' : 'border-border hover:border-foreground/50'}`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="pix"
                      checked={paymentMethod === 'pix'}
                      onChange={() => setPaymentMethod('pix')}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
                                  ${paymentMethod === 'pix' ? 'border-foreground' : 'border-border'}`}>
                      {paymentMethod === 'pix' && (
                        <div className="w-2 h-2 rounded-full bg-foreground" />
                      )}
                    </div>
                    <QrCode className="h-5 w-5" strokeWidth={1.5} />
                    <div>
                      <span className="text-sm">PIX</span>
                      <p className="text-xs text-green-600">5% de desconto</p>
                    </div>
                  </div>
                </label>

                {/* Cartão */}
                <label
                  className={`flex items-center justify-between p-4 border cursor-pointer transition-colors
                            ${paymentMethod === 'credit_card' ? 'border-foreground' : 'border-border hover:border-foreground/50'}`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="credit_card"
                      checked={paymentMethod === 'credit_card'}
                      onChange={() => setPaymentMethod('credit_card')}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
                                  ${paymentMethod === 'credit_card' ? 'border-foreground' : 'border-border'}`}>
                      {paymentMethod === 'credit_card' && (
                        <div className="w-2 h-2 rounded-full bg-foreground" />
                      )}
                    </div>
                    <CreditCard className="h-5 w-5" strokeWidth={1.5} />
                    <div>
                      <span className="text-sm">Cartão de crédito</span>
                      <p className="text-xs text-muted-foreground">Em até 12x sem juros</p>
                    </div>
                  </div>
                </label>

                {/* Boleto */}
                <label
                  className={`flex items-center justify-between p-4 border cursor-pointer transition-colors
                            ${paymentMethod === 'boleto' ? 'border-foreground' : 'border-border hover:border-foreground/50'}`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="boleto"
                      checked={paymentMethod === 'boleto'}
                      onChange={() => setPaymentMethod('boleto')}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
                                  ${paymentMethod === 'boleto' ? 'border-foreground' : 'border-border'}`}>
                      {paymentMethod === 'boleto' && (
                        <div className="w-2 h-2 rounded-full bg-foreground" />
                      )}
                    </div>
                    <Barcode className="h-5 w-5" strokeWidth={1.5} />
                    <div>
                      <span className="text-sm">Boleto bancário</span>
                      <p className="text-xs text-muted-foreground">Vencimento em 3 dias</p>
                    </div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Resumo do pedido */}
          <div className="lg:col-span-2">
            <div className="bg-background p-6 lg:sticky lg:top-8">
              <h2 className="text-sm tracking-wider mb-6">RESUMO DO PEDIDO</h2>

              {/* Lista de produtos */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 aspect-[3/4] flex-shrink-0 bg-muted">
                      {item.product.images?.[0] && (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs tracking-wider truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qtd: {item.quantity}</p>
                      <p className="text-xs mt-1">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totais */}
              <div className="space-y-3 text-sm border-t border-border pt-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envio</span>
                  <span>{shippingCost === 0 ? 'GRÁTIS' : formatCurrency(shippingCost)}</span>
                </div>
                {paymentMethod === 'pix' && (
                  <div className="flex justify-between text-green-600">
                    <span>Desconto PIX (5%)</span>
                    <span>-{formatCurrency(total * 0.05)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-border mt-6 pt-6">
                <div className="flex justify-between text-sm tracking-wider mb-6">
                  <span>TOTAL</span>
                  <span className="text-lg">
                    {formatCurrency(paymentMethod === 'pix' ? total * 0.95 : total)}
                  </span>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading || !shippingOption}
                  className="w-full py-4 bg-foreground text-background text-xs tracking-wider
                           hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'PROCESSANDO...' : 'FINALIZAR COMPRA'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
