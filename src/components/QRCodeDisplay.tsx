import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Copy, CheckCircle, QrCode, ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { toast } from 'sonner'
import type { TransactionData } from '@/App'

type QRCodeDisplayProps = {
  data: TransactionData
  onConfirm: () => void
  onBack: () => void
}

export function QRCodeDisplay({ data, onConfirm, onBack }: QRCodeDisplayProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.walletAddress)
      setCopied(true)
      toast.success('Address copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy address')
    }
  }

  return (
    <Card className="border-border/50 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <QrCode className="text-primary" size={28} weight="duotone" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-2xl font-bold tracking-tight">Scan to Pay</CardTitle>
            <CardDescription className="text-muted-foreground">
              Send {data.amount} {data.cryptocurrency} to the address below
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
              Cryptocurrency
            </p>
            <p className="text-xl font-bold">{data.cryptocurrency}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
              Amount
            </p>
            <p className="text-xl font-bold text-primary">{data.amount}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-info/20 text-info">
              {data.network}
            </Badge>
          </div>
        </div>

        <div className="flex justify-center py-6 animate-in zoom-in duration-500 delay-200">
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <QRCodeSVG
              value={data.walletAddress}
              size={280}
              level="H"
              includeMargin={false}
              className="rounded-lg"
            />
          </div>
        </div>

        <Alert className="bg-muted/30 border-border/50">
          <AlertDescription className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                Wallet Address
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-8 px-3 hover:bg-primary/10"
              >
                {copied ? (
                  <>
                    <CheckCircle className="mr-1.5 text-success" size={16} weight="fill" />
                    <span className="text-xs">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="mr-1.5" size={16} weight="bold" />
                    <span className="text-xs">Copy</span>
                  </>
                )}
              </Button>
            </div>
            <p className="font-mono text-sm break-all bg-background/50 p-3 rounded-lg border border-border/30">
              {data.walletAddress}
            </p>
          </AlertDescription>
        </Alert>

        <div className="pt-4 space-y-3">
          <Alert className="bg-primary/5 border-primary/20">
            <AlertDescription className="text-xs text-foreground/80">
              <span className="font-semibold">Important:</span> Send only {data.cryptocurrency} to this address via {data.network}. 
              Sending other cryptocurrencies or using incorrect networks may result in permanent loss.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onBack}
              className="flex-1 h-12 border-border/50 hover:bg-muted/50"
            >
              <ArrowLeft className="mr-2" weight="bold" />
              Back
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1 h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Confirm Payment
              <ArrowRight className="ml-2" weight="bold" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}