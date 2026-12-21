import type { OrderRecord } from '../types';
import { formatCurrency } from './format';

/**
 * Gera uma imagem PNG de alta legibilidade do Comprovante de Pedido
 * para download e envio ao WhatsApp junto com o comprovante do PIX.
 */
export async function generateReceiptPngBlob(order: OrderRecord): Promise<Blob> {
  const width = 820;
  const itemRowHeight = 36;
  const height = Math.max(760, 520 + order.items.length * itemRowHeight);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas não suportado neste navegador.');

  // Fundo branco
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Cabeçalho azul escuro
  ctx.fillStyle = '#0B1E3D';
  ctx.fillRect(0, 0, width, 138);

  // Faixa vermelha de destaque
  ctx.fillStyle = '#E61E43';
  ctx.fillRect(0, 138, width, 6);

  // Título da distribuidora
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px Outfit, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('IMPERIAL BEBIDAS', width / 2, 62);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 16px Inter, sans-serif';
  ctx.fillText('COMPROVANTE DE PEDIDO', width / 2, 98);

  // Aviso obrigatório de validade condicionada ao comprovante PIX
  ctx.fillStyle = '#FEF2F2';
  ctx.strokeStyle = '#E61E43';
  ctx.lineWidth = 2;
  ctx.fillRect(48, 168, width - 96, 66);
  ctx.strokeRect(48, 168, width - 96, 66);

  ctx.fillStyle = '#B91C1C';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'VÁLIDO SOMENTE MEDIANTE APRESENTAÇÃO DO COMPROVANTE DO PIX',
    width / 2,
    197
  );
  ctx.fillStyle = '#7F1D1D';
  ctx.font = '500 13px Inter, sans-serif';
  ctx.fillText(
    order.pixMode === 'DEMO'
      ? 'Ambiente demonstrativo — envie este comprovante + comprovante PIX no WhatsApp para finalizar.'
      : 'Envie este comprovante junto com o comprovante bancário do PIX no WhatsApp.',
    width / 2,
    220
  );

  // Metadados do pedido
  ctx.textAlign = 'left';
  let y = 272;
  const left = 52;
  const right = width - 52;

  const drawPair = (label: string, value: string) => {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 14px Inter, sans-serif';
    ctx.fillText(label, left, y);
    ctx.fillStyle = '#0B1E3D';
    ctx.font = '700 14px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(value, right, y);
    ctx.textAlign = 'left';
    y += 28;
  };

  drawPair('Pedido:', `#${order.id}`);
  drawPair('Data:', new Date(order.createdAt).toLocaleString('pt-BR'));
  drawPair('Cliente:', order.customerName);
  drawPair('CPF:', order.customerCpf);
  drawPair('Telefone:', order.customerPhone);
  drawPair('Código PIX (TXID):', order.pixTxid);

  // Endereço
  ctx.fillStyle = '#64748B';
  ctx.font = '600 14px Inter, sans-serif';
  ctx.fillText('Entrega:', left, y);
  ctx.fillStyle = '#0B1E3D';
  ctx.font = '600 14px Inter, sans-serif';
  ctx.fillText(order.addressSummary.slice(0, 68), left + 75, y);
  y += 32;

  // Divisor
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(left, y);
  ctx.lineTo(right, y);
  ctx.stroke();
  y += 30;

  // Itens
  ctx.fillStyle = '#0B1E3D';
  ctx.font = '800 16px Outfit, Inter, sans-serif';
  ctx.fillText('ITENS DO PEDIDO', left, y);
  y += 28;

  for (const item of order.items) {
    const label = `${item.quantity}x ${item.product.name}`;
    const trimmed = label.length > 56 ? `${label.slice(0, 53)}...` : label;
    ctx.fillStyle = '#1E293B';
    ctx.font = '500 14px Inter, sans-serif';
    ctx.fillText(trimmed, left, y);

    ctx.fillStyle = '#0B1E3D';
    ctx.font = '700 14px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(formatCurrency(item.product.price * item.quantity), right, y);
    ctx.textAlign = 'left';
    y += itemRowHeight;
  }

  // Divisor
  ctx.strokeStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(left, y);
  ctx.lineTo(right, y);
  ctx.stroke();
  y += 30;

  // Totais
  drawPair('Subtotal:', formatCurrency(order.subtotal));
  if (order.discount > 0) {
    drawPair(
      `Desconto${order.couponCode ? ` (${order.couponCode})` : ''}:`,
      `- ${formatCurrency(order.discount)}`
    );
  }
  drawPair(
    'Entrega:',
    order.deliveryFee === 0 ? 'Grátis' : formatCurrency(order.deliveryFee)
  );

  y += 6;
  ctx.fillStyle = '#0B1E3D';
  ctx.font = '800 22px Outfit, Inter, sans-serif';
  ctx.fillText('TOTAL A PAGAR (PIX)', left, y);
  ctx.fillStyle = '#E61E43';
  ctx.textAlign = 'right';
  ctx.fillText(formatCurrency(order.total), right, y);

  // Rodapé do comprovante
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 12px Inter, sans-serif';
  ctx.fillText(
    'Imperial Bebidas • WhatsApp +55 (27) 99501-9111 • Venda proibida para menores de 18 anos',
    width / 2,
    height - 28
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Falha ao gerar imagem do comprovante.'));
    }, 'image/png');
  });
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
