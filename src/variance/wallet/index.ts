/** Инвариант контракта: баланс никогда не становится отрицательным. */

export type Wallet = {
  owner: string;
  balanceRub: number;
};

export type WalletOp =
  | { kind: "topup"; amountRub: number }
  | { kind: "pay"; amountRub: number };

export type WalletResult =
  | { ok: true; wallet: Wallet }
  | { ok: false; wallet: Wallet; reason: string };

function assertInvariant(wallet: Wallet): void {
  if (wallet.balanceRub < 0) {
    throw new Error("Инвариант нарушен: balanceRub < 0");
  }
}

export function applyWalletOp(wallet: Wallet, op: WalletOp): WalletResult {
  assertInvariant(wallet);

  if (op.amountRub <= 0) {
    return { ok: false, wallet, reason: "Сумма операции должна быть положительной" };
  }

  if (op.kind === "topup") {
    const next: Wallet = {
      owner: wallet.owner,
      balanceRub: wallet.balanceRub + op.amountRub,
    };
    assertInvariant(next);
    return { ok: true, wallet: next };
  }

  if (wallet.balanceRub < op.amountRub) {
    return {
      ok: false,
      wallet,
      reason: "Недостаточно средств: списание сломало бы balanceRub >= 0",
    };
  }

  const next: Wallet = {
    owner: wallet.owner,
    balanceRub: wallet.balanceRub - op.amountRub,
  };
  assertInvariant(next);
  return { ok: true, wallet: next };
}

export function runWallet(): {
  start: number;
  afterTopup: number;
  afterPay: number;
  rejectedPay: WalletResult;
} {
  const start: Wallet = { owner: "Лавка на Покровке", balanceRub: 5000 };
  const afterTopup = applyWalletOp(start, { kind: "topup", amountRub: 1200 });
  if (!afterTopup.ok) {
    throw new Error(afterTopup.reason);
  }

  const afterPay = applyWalletOp(afterTopup.wallet, { kind: "pay", amountRub: 2500 });
  if (!afterPay.ok) {
    throw new Error(afterPay.reason);
  }

  const rejectedPay = applyWalletOp(afterPay.wallet, { kind: "pay", amountRub: 4000 });

  return {
    start: start.balanceRub,
    afterTopup: afterTopup.wallet.balanceRub,
    afterPay: afterPay.wallet.balanceRub,
    rejectedPay,
  };
}

const result = runWallet();
if (
  result.afterTopup !== 6200 ||
  result.afterPay !== 3700 ||
  result.rejectedPay.ok !== false ||
  result.rejectedPay.wallet.balanceRub !== 3700
) {
  throw new Error(`Инвариант кошелька нарушен: ${JSON.stringify(result)}`);
}

console.log(JSON.stringify(result, null, 2));
