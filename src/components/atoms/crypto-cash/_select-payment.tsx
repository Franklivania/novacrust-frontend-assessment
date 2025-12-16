
type PaymentOptions = {
  label: React.ReactNode;
  value: string;
}

export const paymentOptions: PaymentOptions[] = [
  {
    label: <span className="flex items-center gap-3"><img src="/icons/metamask.svg" alt="Metamask" className="size-6" /> <p className="font-outfit">Metamask</p></span>,
    value: 'metamask'
  },
  {
    label: <span className="flex items-center gap-3"><img src="/icons/rainbow.svg" alt="Rainbow" className="size-6" /> <p className="font-outfit">Rainbow</p></span>,
    value: 'rainbow'
  },
  {
    label: <span className="flex items-center gap-3"><img src="/icons/wallet-connect.svg" alt="Wallet Connect" className="size-6" /> <p className="font-outfit">Wallet Connect</p></span>,
    value: 'wallet-connect'
  },
  {
    label: <span className="flex items-center gap-3"><img src="/icons/wallet.svg" alt="others" className="size-6" /> <p className="font-outfit">Other Crypto Wallets(Binance, Coinbase, Bybit etc.)</p></span>,
    value: 'others'
  },
]