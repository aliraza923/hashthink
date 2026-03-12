import { Injectable } from '@nestjs/common';
import currencies from '../../../mock/currency.json';

@Injectable()
export class CurrencyService {
    getCurrencies() {
        return currencies;
    }
}
