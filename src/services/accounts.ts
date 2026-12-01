/**
 * House accounts. Committing a proposal's funding will debit the account
 * through the accounts API; until that exists, debit() reports that it isn't
 * connected and changes nothing.
 */

export interface DebitRequest {
  proposalId: number;
  amount: string; // decimal, e.g. "120.00"
  account: string | null; // null = open a new account
  actor: string;
}

export type DebitResult = { ok: true; reference: string } | { ok: false; reason: string };

export async function debit(req: DebitRequest): Promise<DebitResult> {
  // TODO: POST to the accounts API.
  console.log(`[accounts] debit not sent (no accounts API): proposal #${req.proposalId}, $${req.amount}, account ${req.account ?? "(new)"}, by ${req.actor}`);
  return { ok: false, reason: "The accounts API isn't connected yet." };
}
