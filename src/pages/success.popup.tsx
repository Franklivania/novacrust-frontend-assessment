import { Icon } from "@iconify/react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function SuccessPopUp() {
  const [isCopied, setIsCopied] = useState(false);
  const transactionId = "NC123456789";
  const handleCopy = () => {
    navigator.clipboard.writeText(transactionId);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  return (
    <section className="w-full h-screen flex">
      <div className="w-full max-w-xl flex flex-col items-center justify-center m-auto space-y-6">
        <img src="/logo.svg" alt="Novacrust" aria-label="Novacrust Logo" aria-labelledby="novacrust-logo" />

        <Icon icon="si:check-circle-fill" className="size-20 text-green-600" />

        <section className="w-full">
          <h3 className="font-outfit text-center">Your transaction is processing</h3>
          <p className="font-outfit opacity-60 text-center">The recipient will recieve it shortly</p>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-100 mt-8">
            <p className="font-outfit text-sm! text-gray-600">Transaction ID</p>

            <span className="flex items-center gap-2 text-primary">
              <p className="font-outfit">{transactionId}</p>
              {isCopied ?
                <>
                  <small className="text-green-500">copied</small>
                  <Icon icon="line-md:check-all" className="size-4 text-green-500" />
                </>
                : <Icon icon="ph:copy-light" className="size-4" onClick={handleCopy} />
              }
            </span>
          </div>
        </section>

        <Link to='/' className="font-outfit text-primary font-semibold! text-center mt-10">Go back to home</Link>
      </div>
    </section>
  )
}
