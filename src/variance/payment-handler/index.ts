import type { CardPayment, Payment, Writer } from "../domain.js";

export type Settlement = {
  paymentId: string;
  amountRub: number;
  feeRub: number;
  netRub: number;
};

export function settleCardPayment(payment: CardPayment): Settlement {
  const feeRub = Math.round(payment.amountRub * payment.feeRate);
  return {
    paymentId: payment.id,
    amountRub: payment.amountRub,
    feeRub,
    netRub: payment.amountRub - feeRub,
  };
}

export const logAnyPayment: Writer<Payment> = (payment) => {
  void payment.id;
};

export function settleAndLog(
  payment: CardPayment,
  sink: Writer<CardPayment>,
): Settlement {
  const settlement = settleCardPayment(payment);
  sink(payment);
  return settlement;
}

export function runPaymentHandler(): Settlement {
  const payment: CardPayment = {
    id: "pay-17",
    amountRub: 15000,
    payer: "ООО Северный склад",
    last4: "4242",
    feeRate: 0.018,
  };

  // Writer<Payment> принимает любой Payment, значит принимает и CardPayment.
  return settleAndLog(payment, logAnyPayment);
}

const result = runPaymentHandler();
if (result.feeRub !== 270 || result.netRub !== 14730) {
  throw new Error(`Неверный расчёт платежа: ${JSON.stringify(result)}`);
}

console.log(JSON.stringify(result, null, 2));
