import type { Plan } from "./Episode";
import { EP01 } from "./ep01";
import { EP02 } from "./ep02";
import { EP03 } from "./ep03";

export const PLANS: Record<string, Plan> = { ep01_loan_app: EP01, ep02_emergency_fund: EP02, ep03_kyc_call: EP03 };
