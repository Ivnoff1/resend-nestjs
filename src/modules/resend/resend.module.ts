import { Module } from '@nestjs/common';
import { ResendService } from './resend.service';
import { ResendController } from './resend.controller';

@Module({
  providers: [ResendService],
  controllers: [ResendController]
})
export class ResendModule {}
