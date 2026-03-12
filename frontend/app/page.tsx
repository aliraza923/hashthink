import Receiver from "@/components/receivers/receiver"
import { END_POINTS } from "@/constants/url"

export default async function Page() {
  const [transactionRes, currencyRes] = await Promise.all([
    fetch(END_POINTS.TRANSACTIONS_GROUPED),
    fetch(END_POINTS.CURRENCIES),
  ])

  const [transactionData, currencyData] = await Promise.all([
    transactionRes.json(),
    currencyRes.json(),
  ])

  if (!transactionRes.ok) {
    return <div>Error fetching transaction data: {transactionRes.statusText}</div>
  }

  if (!currencyRes.ok) {
    return <div>Error fetching currency data: {currencyRes.statusText}</div>
  }

  return (
    <Receiver transactions={transactionData} currencies={currencyData} />
  )
}
