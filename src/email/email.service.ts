import { MailerService } from "@nestjs-modules/mailer";

import { Injectable } from "@nestjs/common";

@Injectable()
export class EmailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendPriceAlert(userEmail: string, productName: string, price: string) {
    await this.mailerService.sendMail({
      to: userEmail,
      subject: `Price Alert: ${productName}`,
      text: `Good news! The price of ${productName} has dropped to ${price}.`,
      html: `<b>Good news!</b><br>The price of <b>${productName}</b> has dropped to <b>${price}</b>.`,
    });
  }
}
