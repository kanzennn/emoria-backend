// src/config/validation/validate-env.ts
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { EnvDto } from './env.dto';

export function validateEnv(config: Record<string, unknown>) {
  const normalized: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(config)) {
    normalized[k] = typeof v === 'string' ? v.trim() : v;
  }

  const env = plainToInstance(EnvDto, normalized, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(env, {
    skipMissingProperties: false,
    whitelist: false,
    forbidUnknownValues: false,
  });

  if (errors.length > 0) {
    const messages = errors
      .flatMap((e) =>
        Object.values(e.constraints ?? {}).map((m) => `${e.property}: ${m}`),
      )
      .join('\n');

    throw new Error(`ENV validation error:\n${messages}`);
  }

  return normalized;
}
