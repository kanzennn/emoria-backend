import { registerAs } from '@nestjs/config';

export default registerAs('mailer', () => ({
  host: process.env.MAILER_HOST!,
  port: Number(process.env.MAILER_PORT),
  secure: process.env.MAILER_SECURE === 'true',

  auth: {
    user: process.env.MAILER_USER!,
    pass: process.env.MAILER_PASSWORD!,
  },

  tls: {
    rejectUnauthorized: process.env.MAILER_TLS_REJECT_UNAUTHORIZED === 'true',
  },
}));
