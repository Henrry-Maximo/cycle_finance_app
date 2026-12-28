import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

export function TermsLicense() {
  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>Termos de Uso</DialogTitle>
        <DialogDescription>
          Leia com atenção antes de utilizar a plataforma.
        </DialogDescription>
      </DialogHeader>

      <Separator />

      <div className="text-muted-foreground flex max-h-96 flex-col gap-4 overflow-y-auto pr-1 text-sm">
        <div className="space-y-1">
          <p className="text-foreground font-medium">Sobre a plataforma</p>
          <p>
            O Cycle Finance é um sistema de gerenciamento financeiro que permite
            registrar despesas manualmente ou através da captura de comprovantes
            pela câmera do dispositivo. O sistema oferece visualizações e
            análises dos gastos por dia, mês e ano.
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">Uso da plataforma</p>
          <p>
            Ao utilizar o Cycle Finance, você concorda em usar a plataforma
            apenas para fins legítimos. É proibido:
          </p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Usar a plataforma para fins ilegais ou não autorizados</li>
            <li>Tentar acessar dados de outros usuários</li>
            <li>Interferir no funcionamento adequado do serviço</li>
          </ul>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">Conta e acesso</p>
          <p>
            Cada usuário é identificado por um JWT renovado automaticamente via
            refresh token. Ao deletar sua conta, todas as despesas e categorias
            vinculadas serão removidas permanentemente. O token de reset de
            senha expira em 15 minutos e só pode ser usado uma vez.
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">Privacidade e dados</p>
          <p>
            O Cycle Finance coleta e armazena os seguintes dados fornecidos pelo
            usuário:
          </p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Dados de cadastro: nome e e-mail</li>
            <li>Dados financeiros: despesas registradas e suas categorias</li>
          </ul>
          <p className="mt-2">
            Esses dados são armazenados exclusivamente para uso do próprio
            usuário e não são compartilhados com terceiros, exceto no caso
            descrito abaixo.
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">
            Processamento de comprovantes por IA
          </p>
          <p>
            Ao utilizar a funcionalidade opcional de escaneamento de
            comprovantes, a imagem enviada é transmitida aos servidores da API
            do modelo Gemini, desenvolvido pelo Google (localizados no
            exterior), exclusivamente para extração automática das informações
            da despesa. Nenhuma imagem é armazenada pelo Cycle Finance após o
            processamento.
          </p>
          <p className="mt-2">
            Durante a fase alpha, o processamento utiliza uma chave
            compartilhada da plataforma em ambiente de testes. Quando utilizada
            a chave de API própria do usuário, o processamento ocorre sob a
            conta e o plano contratados diretamente pelo usuário junto ao
            Google, sendo a chave armazenada de forma criptografada e usada
            apenas para essa finalidade. Recomendamos ocultar dados sensíveis
            (como CPF ou dados bancários) antes de enviar a imagem. O uso está
            sujeito à{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-primary font-medium underline underline-offset-4"
            >
              Política de Privacidade do Google
            </a>{' '}
            e aos{' '}
            <a
              href="https://google.dev"
              target="_blank"
              rel="noreferrer"
              className="text-primary font-medium underline underline-offset-4"
            >
              Termos da API do Gemini
            </a>
            .
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">Licença do código-fonte</p>
          <p>
            O código-fonte é distribuído sob a licença MIT. Isso se aplica ao
            código em si, não ao serviço hospedado nem aos dados dos usuários.
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-foreground font-medium">
            Isenção de responsabilidade
          </p>
          <p>
            A plataforma é fornecida "no estado em que se encontra", sem
            garantias de qualquer tipo. O autor não se responsabiliza por danos
            decorrentes do uso ou incapacidade de uso do serviço.
          </p>
        </div>
      </div>
    </DialogContent>
  );
}
