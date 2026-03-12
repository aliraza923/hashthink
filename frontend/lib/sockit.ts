import { io } from "socket.io-client"
import { useTransactionStore } from "@/store/transactions"
import { TRANSACTION_EVENT_TYPE } from "@/constants/enums"
import { BASE_URL } from "@/constants/url"

export function initSocket() {
    const socket = io(BASE_URL + "/transaction", {
        path: "/socket-transaction",
    })

    socket.on("connect", () => {
        console.log("Connected to socket")
    })

    socket.on("disconnect", () => {
        console.log("Disconnected from socket")
    })

    socket.on("error", (err) => {
        console.log("Error from socket", err)
    })

    const updateTransaction = useTransactionStore.getState().transactionUpdate
    const addTransaction = useTransactionStore.getState().transactionCreate

    socket.on(TRANSACTION_EVENT_TYPE.TRANSACTION_CREATED, (tx) => {
        addTransaction(tx)
    })

    socket.on(TRANSACTION_EVENT_TYPE.TRANSACTION_UPDATED, (tx) => {
        updateTransaction(tx)
    })
}