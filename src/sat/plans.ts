import type { Plan } from "./Episode";
import { EP01 } from "./ep01";
import { EP02 } from "./ep02";
import { EP03 } from "./ep03";
import { EP04 } from "./ep04";
import { EP05 } from "./ep05";
import { EP06 } from "./ep06";
import { EP07 } from "./ep07";
import { EP08 } from "./ep08";
import { EP09 } from "./ep09";
import { EP10 } from "./ep10";
import { EP11 } from "./ep11";
import { EP12 } from "./ep12";
import { EP13 } from "./ep13";
import { EP14 } from "./ep14";
import { EP15 } from "./ep15";
import { EP16 } from "./ep16";

export const PLANS: Record<string, Plan> = { ep01_loan_app: EP01, ep02_emergency_fund: EP02, ep03_kyc_call: EP03, ep04_upi_collect: EP04, ep05_digital_arrest: EP05, ep06_gift_customs: EP06, ep07_fake_job: EP07, ep08_lottery_gift: EP08, ep09_minimum_due: EP09, ep10_qr_receive: EP10, ep11_task_scam: EP11, ep12_electricity_bill: EP12, ep13_screen_share: EP13, ep14_fake_sale_site: EP14, ep15_new_year_rule: EP15, ep16_50_30_20: EP16 };
