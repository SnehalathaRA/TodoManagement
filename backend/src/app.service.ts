import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const msg = this.getMyName()
    return msg + ' from RA';
  }
 
  getMyName(): string {
    return 'Hello World! i am Sneha';
  }
}
