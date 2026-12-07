export const API_HOST = "159.89.163.174";
export const PRODUCT_ID = 34;
export const COUNTRY_CODE = "234";
export const OPERATOR_CODE = "NGMTN";

/**
 * Nginx proxies /vas-api/ -> http://159.89.163.174/
 * so /vas-api/prod/... becomes http://159.89.163.174/prod/...
 */
export const API_BASE = "/vas-api/prod";

export const buildLoginUrl = (msisdn) =>
  `${API_BASE}/CPLogin/${OPERATOR_CODE}?pid=${PRODUCT_ID}&msisdn=${encodeURIComponent(msisdn)}`;

export const buildUnsubUrl = (msisdn) =>
  `${API_BASE}/BIQA/unsub?cp=1&pid=${PRODUCT_ID}&msisdn=${encodeURIComponent(msisdn)}`;

/** Normalize local NG number into MSISDN with country code 234. */
export const toMsisdn = (localNumber) => {
  let digits = String(localNumber || "").replace(/\D/g, "");
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0")) digits = digits.slice(1);
  return `${COUNTRY_CODE}${digits}`;
};
