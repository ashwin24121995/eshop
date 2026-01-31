export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};

export const COMPANY_INFO = {
  name: "YANGTZE SNC E-COMMERCE PRIVATE LIMITED",
  gst: "07AABCY8991L1ZG",
  address: {
    line1: "37 G-2 579 GALI NO.14, SAI ENCLAV MOHAN GARDEN",
    line2: "D. K. Mohan Garden",
    city: "New Delhi",
    district: "West Delhi",
    state: "Delhi",
    pincode: "110059",
    country: "INDIA",
  },
  contact: {
    phone: "7048970401",
    email: "support@cosmicparade.com",
  },
};

export const CURRENCY = "INR";
export const CURRENCY_SYMBOL = "₹";
