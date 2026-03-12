import { Currency } from '@/constants/types';
import { create } from 'zustand';
import { combine, persist } from 'zustand/middleware'

export type CurrencyStore = {
    selected?: string,
    currencies: Currency[],
}

const initialState: CurrencyStore = {
    selected: undefined,
    currencies: [],
}

export const useCurrency = create(
    persist(
        combine(
            initialState,
            (set) => ({
                setCurrencies: (currencies: Currency[]) => {
                    set((state) => ({
                        ...state,
                        currencies,
                        selected: currencies?.find(currency => currency.default)?.code || currencies?.[0]?.code,
                    }))
                },
                setSelected: (selected: string) => {
                    set((state) => ({
                        ...state,
                        selected,
                    }))
                },
            }),
        ),
        {
            name: 'currencies',
        }
    ),
);

export const getCountry = (code: string) => {
    return useCurrency.getState().currencies.find(currency => currency.code === code)?.country
}