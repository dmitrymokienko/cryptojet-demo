import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Plus, Copy } from '@phosphor-icons/react'
import { toast } from 'sonner'
import type { TransactionData } from '@/App'

type SuccessScreenProps = {
  data: TransactionData
  onNewTransaction: () => void
}

export function SuccessScreen({ data, onNewTransaction }: SuccessScreenProps) {
  const handleCopyTxId = async () => {
    try {
      await navigator.clipboard.writeText(data.transactionId)
      toast.success('Transaction ID copied')
    } catch (err) {
      toast.error('Failed to copy')
    }
  }

  return (
    <Card className="border-border/50 shadow-2xl animate-in fade-in zoom-in duration-500">
      <CardContent className="py-12 px-8">
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="relative animate-in zoom-in duration-500 delay-100">
            <div className="absolute inset-0 bg-success/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative bg-success/10 p-6 rounded-full border-4 border-success/30">
              <CheckCircle 
                size={80} 
                weight="fill" 
                className="text-success"
              />
            </div>
          </div>

          <div className="text-center space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <h2 className="text-3xl font-bold tracking-tight">Payment Successful!</h2>
            <p className="text-muted-foreground text-sm max-w-md">
              Your transaction has been confirmed on the blockchain
            </p>
          </div>

          <div className="w-full max-w-md space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <div className="bg-muted/30 rounded-lg p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                    Amount
                  </p>
                  <p className="text-2xl font-bold text-primary">{data.amount} {data.cryptocurrency}</p>
                </div>
                <Badge className="bg-success/20 text-success border-success/30">
                  Confirmed
                </Badge>
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                    Network
                  </p>
                  <p className="text-sm font-medium">{data.network}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                    Wallet Address
                  </p>
                  <p className="text-xs font-mono break-all text-foreground/80 bg-background/50 p-2 rounded border border-border/30">
                    {data.walletAddress}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                      Transaction ID
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyTxId}
                      className="h-6 px-2 text-xs hover:bg-primary/10"
                    >
                      <Copy size={12} weight="bold" className="mr-1" />
                      Copy
                    </Button>
                  </div>
                  <p className="text-xs font-mono break-all text-foreground/80 bg-background/50 p-2 rounded border border-border/30">
                    {data.transactionId}
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center text-xs text-muted-foreground bg-success/5 p-3 rounded-lg border border-success/20">
              Transaction timestamp: {new Date().toLocaleString()}
            </div>
          </div>

          <Button
            onClick={onNewTransaction}
            className="w-full max-w-md h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500"
          >
            <Plus className="mr-2" weight="bold" size={20} />
            Create New Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}