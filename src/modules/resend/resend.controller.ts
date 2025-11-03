import { Body, Controller, Post } from '@nestjs/common';
import { ResendService } from './resend.service';
import { BatchEmailDto, SendEmailDto } from './dto';

@Controller('resend')
export class ResendController {
  constructor(private readonly resendService: ResendService) {}

  @Post()
  async sendEmail(@Body() data: SendEmailDto) {
    return await this.resendService.sendEmail(data);
  }

    @Post()
  async sendBatchEmail(@Body() data: BatchEmailDto) {
    return await this.resendService.sendBatchEmail(data.emails);
  }


}
