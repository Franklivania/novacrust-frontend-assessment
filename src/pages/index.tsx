import ComingSoon from '@/components/atoms/_coming-soon'
import CryptoCashDisplay from '@/components/atoms/crypto-cash'
import Tabs, { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function DefaultPage() {
  return (
    <main className='min-h-screen flex'>
      <Tabs
        defaultValue='crypto-to-cash'
        variant='covered'
        className='w-full max-w-xl md:h-[734px] flex flex-col m-auto'
      >
        <TabsList className='py-1.5 mx-auto bg-gray-100 rounded-3xl'>
          <TabsTrigger value='crypto-to-cash' title='Crypto to Cash'>
            <span className="sr-only">Crypto to Cash</span>
            <span className="hidden sm:inline">Crypto to Cash</span>
            <span className="sm:hidden">Cr to C</span>
          </TabsTrigger>
          <TabsTrigger value='cash-to-crypto' title='Cash to Crypto'>
            <span className="sr-only">Cash to Crypto</span>
            <span className="hidden sm:inline">Cash to Crypto</span>
            <span className="sm:hidden">C to Cr</span>
          </TabsTrigger>
          <TabsTrigger value='crypto-to-flat-loan' title='Crypto to Flat Loan'>
            <span className="sr-only">Crypto to Flat Loan</span>
            <span className="hidden sm:inline">Crypto to Flat Loan</span>
            <span className="sm:hidden">C to L</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value='crypto-to-cash'>
          <CryptoCashDisplay />
        </TabsContent>
        <TabsContent value='cash-to-crypto' className='w-full h-full'>
          <ComingSoon title="Cash to Crypto" />
        </TabsContent>
        <TabsContent value='crypto-to-flat-loan' className='flex w-full h-full'>
          <ComingSoon title="Crypto to Flat Loan" />
        </TabsContent>
      </Tabs>
    </main>
  )
}
