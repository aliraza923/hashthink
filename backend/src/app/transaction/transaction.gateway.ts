import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseFilters, UsePipes, ValidationPipe } from '@nestjs/common';
import { BadRequestTransformationFilter } from 'src/utils/interceptors';
import { TRANSACTION_EVENT_TYPE } from 'src/utils/constants/enums';
import { Transaction } from 'src/utils/constants/types';

@UseFilters(new BadRequestTransformationFilter())
@UsePipes(new ValidationPipe())
@WebSocketGateway({
  cors: {
    origin: '*',
  },
  path: '/socket-transaction',
  namespace: '/transaction',
})
export class TransactionGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private server!: Server;

  constructor() { }

  async handleConnection(client: Socket, ..._args: any[]) {
    console.log('Connected', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Disconnected', client.id);
  }

  emitTransactionUpdate(tx: Transaction) {
    this.server.emit(TRANSACTION_EVENT_TYPE.TRANSACTION_UPDATED, tx);
  }

  emitTransactionCreate(tx: Transaction) {
    this.server.emit(TRANSACTION_EVENT_TYPE.TRANSACTION_CREATED, tx);
  }
}

