import type { Plan } from "./Episode";
import { EP01 } from "./ep01";
import { EP02 } from "./ep02";
import { EP03 } from "./ep03";
import { EP04 } from "./ep04";
import { EP05 } from "./ep05";
import { EP06 } from "./ep06";
import { EP07 } from "./ep07";

export const PLANS: Record<string, Plan> = { ep01_loan_app: EP01, ep02_emergency_fund: EP02, ep03_kyc_call: EP03, ep04_upi_collect: EP04, ep05_digital_arrest: EP05, ep06_gift_customs: EP06, ep07_fake_job: EP07 };
