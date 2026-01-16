/* eslint-disable @typescript-eslint/unbound-method */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { MailerService } from "@nestjs-modules/mailer";

import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { EmailService } from "./email.service";

describe("EmailService", () => {
  let service: EmailService;
  let mailerService: MailerService;

  const mockMailerService = {
    sendMail: jest.fn().mockResolvedValue({ messageId: "test-id" }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        {
          provide: MailerService,
          useValue: mockMailerService,
        },
      ],
    }).compile();

    service = module.get<EmailService>(EmailService);
    mailerService = module.get<MailerService>(MailerService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should call sendMail with correct parameters", async () => {
    const email = "test@example.com";
    const title = "Laptop";
    const price = "2500";

    await service.sendPriceAlert(email, title, price);

    expect(mailerService.sendMail).toHaveBeenCalled();

    expect(mailerService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: email,
        subject: expect.stringContaining(title),
      }),
    );
  });
});
