import { useState } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { TransactionForm } from '@/components/TransactionForm'
import { QRCodeDisplay } from '@/components/QRCodeDisplay'
import { ProcessingScreen } from '@/components/ProcessingScreen'
import { SuccessScreen } from '@/components/SuccessScreen'

export type TransactionData = {
  cryptocurrency: string
  network: string
  amount: string
  walletAddress: string
  transactionId: string
}

type Step = 'form' | 'qr' | 'processing' | 'success'

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('form')
  const [transactionData, setTransactionData] = useState<TransactionData | null>(null)

  const handleFormSubmit = (data: Omit<TransactionData, 'walletAddress' | 'transactionId'>) => {
    const walletAddress = generateWalletAddress(data.cryptocurrency)
    const transactionId = generateTransactionId()
    
    setTransactionData({
      ...data,
      walletAddress,
      transactionId
    })
    setCurrentStep('qr')
  }

  const handleConfirmPayment = () => {
    setCurrentStep('processing')
    setTimeout(() => {
      setCurrentStep('success')
    }, 3500)
  }

  const handleNewTransaction = () => {
    setCurrentStep('form')
    setTransactionData(null)
  }

  return (
    <>
      <Toaster position="top-center" theme="dark" />
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {currentStep === 'form' && (
            <TransactionForm onSubmit={handleFormSubmit} />
          )}
          {currentStep === 'qr' && transactionData && (
            <QRCodeDisplay 
              data={transactionData} 
              onConfirm={handleConfirmPayment}
              onBack={() => setCurrentStep('form')}
            />
          )}
          {currentStep === 'processing' && (
            <ProcessingScreen />
          )}
          {currentStep === 'success' && transactionData && (
            <SuccessScreen 
              data={transactionData}
              onNewTransaction={handleNewTransaction}
            />
          )}
        </div>
      </div>
    </>
  )
}

function generateWalletAddress(crypto: string): string {
  const prefixes: Record<string, string> = {
    BTC: '1',
    ETH: '0x',
    USDT: '0x',
    BNB: '0x',
    SOL: '',
    XRP: 'r',
  }
  
  const prefix = prefixes[crypto] || '0x'
  const length = crypto === 'ETH' || crypto === 'USDT' || crypto === 'BNB' ? 40 : crypto === 'BTC' ? 33 : 44
  const chars = '0123456789abcdefABCDEF'
  let address = prefix
  
  for (let i = 0; i < length; i++) {
    address += chars[Math.floor(Math.random() * chars.length)]
  }
  
  return address
}

function generateTransactionId(): string {
  const chars = '0123456789abcdefABCDEF'
  let id = '0x'
  for (let i = 0; i < 64; i++) {
    id += chars[Math.floor(Math.random() * chars.length)]
  }
  return id
}

export default App