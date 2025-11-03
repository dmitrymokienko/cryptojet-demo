import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { CurrencyBtc, CurrencyCny, ArrowRight } from '@phosphor-icons/react'

type CryptoOption = {
  value: string
  label: string
  networks: string[]
}

const cryptoOptions: CryptoOption[] = [
  { value: 'BTC', label: 'Bitcoin', networks: ['Bitcoin Mainnet', 'Lightning Network'] },
  { value: 'ETH', label: 'Ethereum', networks: ['Ethereum (ERC20)', 'Arbitrum', 'Optimism', 'Polygon'] },
  { value: 'USDT', label: 'Tether', networks: ['Ethereum (ERC20)', 'Tron (TRC20)', 'BSC (BEP20)', 'Polygon'] },
  { value: 'BNB', label: 'Binance Coin', networks: ['BSC (BEP20)', 'Binance Chain (BEP2)'] },
  { value: 'SOL', label: 'Solana', networks: ['Solana Mainnet'] },
  { value: 'XRP', label: 'Ripple', networks: ['XRP Ledger'] },
]

type TransactionFormProps = {
  onSubmit: (data: { cryptocurrency: string; network: string; amount: string }) => void
}

export function TransactionForm({ onSubmit }: TransactionFormProps) {
  const [cryptocurrency, setCryptocurrency] = useState('')
  const [network, setNetwork] = useState('')
  const [amount, setAmount] = useState('')

  const selectedCrypto = cryptoOptions.find(c => c.value === cryptocurrency)
  const availableNetworks = selectedCrypto?.networks || []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cryptocurrency && network && amount && parseFloat(amount) > 0) {
      onSubmit({ cryptocurrency, network, amount })
    }
  }

  const handleCryptoChange = (value: string) => {
    setCryptocurrency(value)
    setNetwork('')
  }

  const isFormValid = cryptocurrency && network && amount && parseFloat(amount) > 0

  return (
    <Card className="border-border/50 shadow-2xl">
      <CardHeader className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <CurrencyBtc className="text-primary" size={28} weight="duotone" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold tracking-tight">Crypto Payment</CardTitle>
            <CardDescription className="text-muted-foreground">
              Generate a payment request for cryptocurrency
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cryptocurrency" className="text-sm font-semibold">
              Select Cryptocurrency
            </Label>
            <Select value={cryptocurrency} onValueChange={handleCryptoChange}>
              <SelectTrigger id="cryptocurrency" className="h-12 bg-muted/30">
                <SelectValue placeholder="Choose cryptocurrency" />
              </SelectTrigger>
              <SelectContent>
                {cryptoOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{option.value}</span>
                      <span className="text-muted-foreground">- {option.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {cryptocurrency && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="network" className="text-sm font-semibold">
                Select Network
              </Label>
              <Select value={network} onValueChange={setNetwork}>
                <SelectTrigger id="network" className="h-12 bg-muted/30">
                  <SelectValue placeholder="Choose network" />
                </SelectTrigger>
                <SelectContent>
                  {availableNetworks.map(net => (
                    <SelectItem key={net} value={net}>
                      {net}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex flex-wrap gap-2 mt-3">
                {availableNetworks.map(net => (
                  <Badge 
                    key={net} 
                    variant="secondary" 
                    className="bg-secondary/50 text-xs"
                  >
                    {net}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {network && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="amount" className="text-sm font-semibold">
                Amount ({cryptocurrency})
              </Label>
              <Input
                id="amount"
                type="number"
                step="0.00000001"
                min="0"
                placeholder="0.00000000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-12 bg-muted/30 text-lg font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter the amount of {cryptocurrency} to receive
              </p>
            </div>
          )}

          <Button
            type="submit"
            disabled={!isFormValid}
            className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Generate Payment QR Code
            <ArrowRight className="ml-2" weight="bold" />
          </Button>
        </form>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-start gap-3 text-xs text-muted-foreground">
            <CurrencyCny size={16} className="mt-0.5 shrink-0" />
            <p>
              This is a demonstration interface. No real cryptocurrency transactions will be processed.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}