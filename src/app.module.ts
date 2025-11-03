import { Module } from '@nestjs/common';

import { ResendModule } from './modules/resend/resend.module';

@Module({
  imports: [ResendModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
