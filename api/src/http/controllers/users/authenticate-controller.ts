import { FastifyReply, FastifyRequest } from "fastify";

import { InvalidCredentialsError } from "@/use-cases/errors/invalid-credentials-error";
import { makeAuthenticateRegisterUseCase } from "@/use-cases/factories/make-authenticate-use-case";
import { authenticateSessionsBodySchema } from "./schemas/authenticate-sessions.schema";
import { env } from "@/env";

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
  const { email, password } = authenticateSessionsBodySchema.parse(req.body);

  try {
    const authenticateUseCase = makeAuthenticateRegisterUseCase();

    const { user } = await authenticateUseCase.execute({
      email,
      password,
    });=

    const token = await reply.jwtSign(
      {
        role: user.role,
      },
      {
        sign: {
          sub: user.id,
        },
      },
    );

    const refreshToken = await reply.jwtSign(
      {},
      {
        sign: {
          sub: user.id,
          expiresIn: "7d", // usuário perde autenticação se ficar 7 dias sem acessar
        },
      },
    );

    return reply
      .setCookie("refreshToken", refreshToken, {
        path: "/", // todas as rotas podem ler este cookie
        secure: env.NODE_ENV === "production" ? true : false, // cookie encripitado via HTTPs
        sameSite: env.NODE_ENV === "production" ? "none" : "lax", // permite cross-site (Vercel + Render)
        httpOnly: true, // acessado somente pelo backend da aplicação (contexto da requisição/resposta)
      })
      .status(200)
      .send({ token });
  } catch (err) {
    if (err instanceof InvalidCredentialsError) {
      return reply.status(400).send({ message: err.message });
    }

    throw err;
  }
}
