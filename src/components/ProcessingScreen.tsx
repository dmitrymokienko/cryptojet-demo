import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Spinner, CircleNotch } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

export function ProcessingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100
        return prev + 2
      })
    }, 70)

    return () => clearInterval(timer)
  }, [])

  return (
    <Card className="border-border/50 shadow-2xl animate-in fade-in zoom-in duration-300">
      <CardContent className="py-16 px-8">
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative bg-card p-8 rounded-full border-4 border-primary/30">
              <CircleNotch 
                size={80} 
                weight="bold" 
                className="text-primary animate-spin"
              />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Processing Transaction</h2>
            <p className="text-muted-foreground text-sm max-w-md">
              Confirming payment on the blockchain network. This may take a few moments...
            </p>
          </div>

          <div className="w-full max-w-md space-y-3">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Verifying blocks...</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 animate-pulse">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Checking network confirmations</span>
            </div>
            <div className="flex items-center gap-2 animate-pulse delay-150">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Validating transaction signature</span>
            </div>
            <div className="flex items-center gap-2 animate-pulse delay-300">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Broadcasting to network</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}