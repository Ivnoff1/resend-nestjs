import { BadRequestException, Injectable } from '@nestjs/common';
import { Resend } from 'resend';
import { envs } from 'src/config';
import { SendEmail } from './interfaces';

@Injectable()
export class ResendService {
  private readonly resend: Resend;

  constructor() {
    this.resend = new Resend(envs.RESEND_API_KEY);
  }

  async sendEmail({ to, subject, html }: SendEmail) {
    try {
      return await this.resend.emails.send({
        from: `Fyra <${envs.RESEND_FROM_EMAIL}>`,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
      });
    } catch (error) {
      console.log(error);
      throw new BadRequestException('There was an error.');
    }
  }

  async sendBatchEmail(emails: SendEmail[]) {
    return await this.resend.batch.send(
      emails.map(({ to, subject, html }) => ({
        from: `Fyra <${envs.resendFromEmail}>`,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
      })),
    );
  }
}
