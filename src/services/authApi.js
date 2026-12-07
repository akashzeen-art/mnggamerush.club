import { buildLoginUrl, buildUnsubUrl } from "../config/api";

const cleanRedirectUrl = (url) =>
  String(url || "")
    .replace(/\s+/g, "")
    .trim();

export async function loginWithMsisdn(msisdn) {
  const res = await fetch(buildLoginUrl(msisdn), {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Login failed (${res.status})`);
  }

  const data = await res.json();
  const status = String(data.response || "").toUpperCase();

  if (status === "ACTIVE") {
    return {
      status: "ACTIVE",
      msisdn,
      actDate: data.actDate || "",
      renewDate: data.renewDate || "",
      pricePoint: data.pricePoint || "",
      validity: data.validity || "",
      unsubUrl: cleanRedirectUrl(data.unsubUrl),
    };
  }

  if (status === "INACTIVE") {
    return {
      status: "INACTIVE",
      msisdn,
      redirectURL: cleanRedirectUrl(data.redirectURL),
    };
  }

  throw new Error(data.errorMessage || "Unexpected login response");
}

export async function unsubscribeMsisdn(msisdn) {
  const res = await fetch(buildUnsubUrl(msisdn), {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Unsubscribe failed (${res.status})`);
  }

  const data = await res.json();
  const status = String(data.response || "").toUpperCase();

  // API may return SUCCECSS (typo) or SUCCESS
  const ok = status === "SUCCESS" || status === "SUCCECSS";

  return {
    ok,
    message: data.errorMessage || (ok ? "Service Deactivated Successfully" : "Service Deactivation Failed"),
  };
}
