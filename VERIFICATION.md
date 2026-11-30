# Internal Business Verification Checklist — Paras Enterprises

> **Keep internal only:** Do NOT display this checklist as public content on the live website.

## 1. Identity & Profile Disambiguation (Indore)

Multiple distinct entities share the **Paras Enterprises** name in Indore. Confirm directly with the client which exact business profile owns this website before enabling verified contact details or `LocalBusiness` structured data:

- **Candidate Building-Material Listing (Unverified):**
  - Name: `Paras Enterprises`
  - Category: `Building Materials Supplier`
  - Address: `167/A, Tulsi Nagar Road, opposite BCM Paradise, Tulsi Nagar, Nipania, Indore, Madhya Pradesh 452010`
  - Published phone: `+91 62623 68888`
  - Displayed listing metrics: `4.8/5` (`23 reviews`), hours listed as `24 hours daily`
  - *Action:* Confirm with the owner whether this is their exact outlet, phone, hours, and street address. Do NOT publish until confirmed.
- **Separate Entity — Do NOT Mix:**
  - Name: `Shri Paras Enterprises` (`10, Silver Enclave, 11/2, Old Palasia, Indore`, proprietor `Piyush Doshi`, `bleachingsolution.com`)
  - Sector: Acid Washed Natural Clay / Activated Bleaching Earth, Fuller's Earth, Activated Carbon, Filter Aid, Adsorbents, and vegetable oil refining consultancy.
  - *Rule:* Never copy its address, phone, email, proprietor details, GST info, or product list.
- **Ambiguous Directory Listing:**
  - `Paras Enterprises` at `Alok Nagar, Kanadia Road, Indore` — insufficient category verification; do not use unless explicitly confirmed by the client.

## 2. Pre-Launch Owner Confirmation Checklist

- [x] Official phone & WhatsApp number (`+91 8770283974` / `918770283974`), email (`parasenterprise@gmail.com`), and social links (`Instagram`, `Facebook`) added to `src/data/business.ts`
- [ ] Confirm exact legal / trading business name and final logo approval
- [ ] Confirm official street address, pincode, and verified Google Business Profile / Maps link
- [ ] Confirm official business operating hours and exact Instagram/Facebook profile URLs if specific handles are desired
- [ ] Confirm actual stocked building material categories, brands, and delivery/service terms
- [ ] Replace illustrative stock photography with verified outlet, yard, or site photos (if available)
- [ ] Set `verifiedBusinessDetails: true`, `identityVerificationStatus: "verified"`, and `previewMode: false` in `src/data/business.ts`
- [ ] Update `NEXT_PUBLIC_SITE_URL` to the production custom domain and re-deploy
