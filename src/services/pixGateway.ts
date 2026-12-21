/**
 * Arquitetura pronta para integração com gateways de pagamento PIX reais
 * (ex.: Mercado Pago, Asaas, Efí Bank / Gerencianet, Pagar.me).
 *
 * IMPORTANTE:
 * - Enquanto não houver credenciais e endpoint backend configurados em `.env`,
 *   o serviço opera exclusivamente em MODO DEMONSTRAÇÃO.
 * - O QR Code de teste é claramente identificado como DEMONSTRAÇÃO e
 *   NENHUMA confirmação de pagamento é simulada.
 */

export type PixGatewayProvider = 'demo' | 'mercadopago' | 'asaas' | 'efi' | 'pagarme';

export interface PixCreateChargeInput {
  orderId: string;
  amount: number;
  customerName: string;
  customerCpf: string;
  description: string;
}

export interface PixChargeResponse {
  mode: 'DEMO' | 'LIVE';
  provider: PixGatewayProvider;
  txid: string;
  brCode: string;
  amount: number;
  expiresAt: string;
  status: 'DEMO_PENDING_INTEGRATION' | 'PENDING_PAYMENT';
  notice: string;
}

function formatEMVField(id: string, value: string): string {
  const length = value.length.toString().padStart(2, '0');
  return `${id}${length}${value}`;
}

/**
 * Calcula CRC16-CCITT (polinômio 0x1021, inicial 0xFFFF) exigido pelo padrão BR Code / EMV.
 */
function computeCRC16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Gera um payload EMV BR Code de DEMONSTRAÇÃO (sem chave PIX real e sem valor financeiro).
 */
function buildDemoPixPayload(txid: string, amount: number): string {
  const gui = formatEMVField('00', 'br.gov.bcb.pix');
  const demoKey = formatEMVField('01', 'DEMONSTRACAO-SEM-VALOR-FINANCEIRO');
  const demoInfo = formatEMVField('02', 'AMBIENTE TESTE IMPERIAL BEBIDAS');
  const merchantAccount = formatEMVField('26', `${gui}${demoKey}${demoInfo}`);

  const payloadWithoutCrc = [
    formatEMVField('00', '01'),
    merchantAccount,
    formatEMVField('52', '0000'),
    formatEMVField('53', '986'),
    formatEMVField('54', amount.toFixed(2)),
    formatEMVField('58', 'BR'),
    formatEMVField('59', 'IMPERIAL BEBIDAS DEMO'),
    formatEMVField('60', 'VITORIA'),
    formatEMVField('62', formatEMVField('05', txid.slice(0, 25))),
    '6304',
  ].join('');

  return `${payloadWithoutCrc}${computeCRC16(payloadWithoutCrc)}`;
}

export function getPixGatewayConfig(): {
  provider: PixGatewayProvider;
  apiEndpoint: string | null;
  isLiveConfigured: boolean;
} {
  const provider = (import.meta.env.VITE_PIX_GATEWAY_PROVIDER as PixGatewayProvider) || 'demo';
  const apiEndpoint = (import.meta.env.VITE_PIX_API_ENDPOINT as string) || null;
  const isLiveConfigured = Boolean(apiEndpoint && provider !== 'demo');

  return {
    provider,
    apiEndpoint,
    isLiveConfigured,
  };
}

/**
 * Cria uma cobrança PIX.
 * - Se `VITE_PIX_API_ENDPOINT` estiver configurado, chama a API backend do gateway real.
 * - Caso contrário, retorna uma cobrança claramente marcada como MODO DEMONSTRAÇÃO.
 */
export async function createPixCharge(input: PixCreateChargeInput): Promise<PixChargeResponse> {
  const config = getPixGatewayConfig();
  const txid = `DEMO${input.orderId.replace(/[^A-Z0-9]/gi, '').slice(0, 16)}`;
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  if (config.isLiveConfigured && config.apiEndpoint) {
    const response = await fetch(`${config.apiEndpoint}/pix/charges`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        provider: config.provider,
        orderId: input.orderId,
        amount: input.amount,
        customer: {
          name: input.customerName,
          cpf: input.customerCpf.replace(/\D/g, ''),
        },
        description: input.description,
      }),
    });

    if (!response.ok) {
      throw new Error('Não foi possível gerar a cobrança PIX junto ao gateway configurado.');
    }

    const data = await response.json();
    return {
      mode: 'LIVE',
      provider: config.provider,
      txid: data.txid,
      brCode: data.brCode,
      amount: input.amount,
      expiresAt: data.expiresAt || expiresAt,
      status: 'PENDING_PAYMENT',
      notice: 'Cobrança PIX gerada via gateway integrado. Aguardando confirmação real do banco.',
    };
  }

  // Modo Demonstração transparente — não simula pagamento nem confirmação
  return {
    mode: 'DEMO',
    provider: 'demo',
    txid,
    brCode: buildDemoPixPayload(txid, input.amount),
    amount: input.amount,
    expiresAt,
    status: 'DEMO_PENDING_INTEGRATION',
    notice:
      'QR Code de DEMONSTRAÇÃO sem valor financeiro. Configure VITE_PIX_GATEWAY_PROVIDER e VITE_PIX_API_ENDPOINT para ativar cobranças reais via Mercado Pago, Asaas, Efí ou Pagar.me.',
  };
}
