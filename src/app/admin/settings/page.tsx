'use client'

import { useState } from 'react'
import { Save, Store, CreditCard, Truck, Mail, Bell } from 'lucide-react'

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('store')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    // Simular salvamento
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
  }

  const tabs = [
    { id: 'store', name: 'Loja', icon: Store },
    { id: 'payments', name: 'Pagamentos', icon: CreditCard },
    { id: 'shipping', name: 'Envio', icon: Truck },
    { id: 'emails', name: 'E-mails', icon: Mail },
    { id: 'notifications', name: 'Notificações', icon: Bell },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl tracking-wider">Configurações</h1>
          <p className="text-sm text-muted-foreground mt-1">Gerencie as configurações da sua loja</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-foreground text-background
                   text-xs tracking-wider hover:bg-foreground/90 transition-colors disabled:opacity-50"
        >
          <Save className="h-4 w-4" strokeWidth={1.5} />
          {saving ? 'SALVANDO...' : 'SALVAR'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Tabs */}
        <nav className="lg:w-48 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm tracking-wider whitespace-nowrap transition-colors
                          ${activeTab === tab.id
                            ? 'bg-foreground text-background'
                            : 'hover:bg-muted'}`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {tab.name}
              </button>
            )
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 bg-background border border-border p-6">
          {activeTab === 'store' && (
            <div className="space-y-6">
              <h2 className="text-sm tracking-wider border-b border-border pb-4">INFORMAÇÕES DA LOJA</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-wider mb-2">NOME DA LOJA</label>
                  <input
                    type="text"
                    defaultValue="DropStore"
                    className="w-full px-4 py-3 border border-border text-sm
                             focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider mb-2">E-MAIL DE CONTATO</label>
                  <input
                    type="email"
                    defaultValue="contato@dropstore.com.br"
                    className="w-full px-4 py-3 border border-border text-sm
                             focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider mb-2">TELEFONE</label>
                  <input
                    type="tel"
                    defaultValue="(11) 99999-9999"
                    className="w-full px-4 py-3 border border-border text-sm
                             focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider mb-2">CNPJ</label>
                  <input
                    type="text"
                    defaultValue="00.000.000/0001-00"
                    className="w-full px-4 py-3 border border-border text-sm
                             focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-wider mb-2">DESCRIÇÃO</label>
                <textarea
                  rows={4}
                  defaultValue="Sua loja online com os melhores produtos e preços."
                  className="w-full px-4 py-3 border border-border text-sm
                           focus:outline-none focus:border-foreground transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-6">
              <h2 className="text-sm tracking-wider border-b border-border pb-4">CONFIGURAÇÕES DE PAGAMENTO</h2>

              <div className="space-y-4">
                <div className="p-4 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium">Mercado Pago</h3>
                      <p className="text-xs text-muted-foreground">PIX, Cartão de crédito, Boleto</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-700">ATIVO</span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-xs tracking-wider mb-2">ACCESS TOKEN</label>
                      <input
                        type="password"
                        defaultValue="TEST-xxxxx"
                        className="w-full px-4 py-3 border border-border text-sm font-mono
                                 focus:outline-none focus:border-foreground transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider mb-2">PUBLIC KEY</label>
                      <input
                        type="text"
                        defaultValue="TEST-xxxxx"
                        className="w-full px-4 py-3 border border-border text-sm font-mono
                                 focus:outline-none focus:border-foreground transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <h2 className="text-sm tracking-wider border-b border-border pb-4">CONFIGURAÇÕES DE ENVIO</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs tracking-wider mb-2">FRETE GRÁTIS ACIMA DE</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">R$</span>
                    <input
                      type="number"
                      defaultValue="299"
                      className="w-full pl-12 pr-4 py-3 border border-border text-sm
                               focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                </div>

                <div className="p-4 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium">Melhor Envio</h3>
                      <p className="text-xs text-muted-foreground">Cotação automática de frete</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700">SANDBOX</span>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs tracking-wider mb-2">TOKEN</label>
                    <input
                      type="password"
                      defaultValue=""
                      placeholder="Insira seu token do Melhor Envio"
                      className="w-full px-4 py-3 border border-border text-sm
                               focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emails' && (
            <div className="space-y-6">
              <h2 className="text-sm tracking-wider border-b border-border pb-4">TEMPLATES DE E-MAIL</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border">
                  <div>
                    <h3 className="text-sm">Confirmação de pedido</h3>
                    <p className="text-xs text-muted-foreground">Enviado quando o pedido é criado</p>
                  </div>
                  <button className="text-xs tracking-wider underline hover:no-underline">
                    EDITAR
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border">
                  <div>
                    <h3 className="text-sm">Pagamento aprovado</h3>
                    <p className="text-xs text-muted-foreground">Enviado quando o pagamento é confirmado</p>
                  </div>
                  <button className="text-xs tracking-wider underline hover:no-underline">
                    EDITAR
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border">
                  <div>
                    <h3 className="text-sm">Pedido enviado</h3>
                    <p className="text-xs text-muted-foreground">Enviado com código de rastreio</p>
                  </div>
                  <button className="text-xs tracking-wider underline hover:no-underline">
                    EDITAR
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-sm tracking-wider border-b border-border pb-4">NOTIFICAÇÕES</h2>

              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border border-border cursor-pointer">
                  <div>
                    <h3 className="text-sm">Novo pedido</h3>
                    <p className="text-xs text-muted-foreground">Receber notificação a cada novo pedido</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </label>

                <label className="flex items-center justify-between p-4 border border-border cursor-pointer">
                  <div>
                    <h3 className="text-sm">Estoque baixo</h3>
                    <p className="text-xs text-muted-foreground">Alerta quando produto está acabando</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </label>

                <label className="flex items-center justify-between p-4 border border-border cursor-pointer">
                  <div>
                    <h3 className="text-sm">Novo cliente</h3>
                    <p className="text-xs text-muted-foreground">Notificação de cadastro de cliente</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
