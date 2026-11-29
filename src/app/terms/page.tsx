import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Shield, Scale, AlertCircle, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing the use of snackpopculture.com and purchases from Pop Culture Snacks (COREPINE VENTURES LLP).",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#522C28] flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="bg-white rounded-3xl border-2 border-[#522C28]/15 p-6 sm:p-10 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAECE7] text-[#D73B3A] text-xs font-black uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>TERMS OF SERVICE &amp; CONTEST RULES</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl uppercase text-[#25100E] tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#522C28]/70">
            Last Updated: November 2026 • Pop Culture Snacks
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#522C28]/85 pt-2">
            Welcome to <strong>Pop Culture</strong> (website: <span className="underline">snackpopculture.com</span>). These Terms and Conditions govern your access to and use of our website, digital platforms, services, and the purchase of any of our slow-roasted makhana snacks and gift hampers.
          </p>
        </div>

        <div className="bg-white rounded-3xl border-2 border-[#522C28]/15 p-6 sm:p-10 shadow-sm space-y-8 text-sm text-[#522C28]/85 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">1. Merchant Identity &amp; Platform Operation</h2>
            <p>
              This website is owned and operated by <strong>COREPINE VENTURES LLP</strong> (operating brand: <strong>Pop Culture Snacks</strong>, GSTIN: <strong>19AAXFC0336J1Z2</strong>), a Limited Liability Partnership registered under the laws of India, having its principal place of business at Ghoshpukur Kharibari Road, Near Dhamvita Bus Stand, Village Dhamvita, PO Buraganj, Foudigachh, District Darjeeling, West Bengal - 734434, India. Throughout these terms, &ldquo;we&rdquo;, &ldquo;us&rdquo;, and &ldquo;our&rdquo; refer to Pop Culture Snacks / COREPINE VENTURES LLP.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 2 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">2. User Eligibility &amp; Account Obligations</h2>
            <p>
              By accessing our website or placing an order, you represent that you are at least 18 years of age, or that you are accessing the site under the supervision of a parent or legal guardian. You agree to provide accurate, current, and complete purchase, billing, and contact details for all transactions.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 3 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">3. Product Pricing, Availability &amp; Taxes</h2>
            <p>
              All prices displayed on our website are stated in <strong>Indian Rupees (INR ₹)</strong> and are inclusive of applicable Goods and Services Tax (GST) unless specified otherwise. We reserve the right to modify prices, introduce promotional discounts, or discontinue product lines without prior notice.
            </p>
            <p>
              In the unlikely event that a product is listed at an incorrect price due to a clerical or technical error, Pop Culture reserves the right to cancel any orders placed for such items and issue a prompt 100% refund.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 4 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">4. Orders, Payment Gateway &amp; Security</h2>
            <p>
              We partner with trusted, PCI-DSS Level 1 compliant payment service providers—including <strong>PayU Payments Private Limited</strong> and <strong>Shiprocket Fastrr Checkout</strong>—to process digital payments safely.
            </p>
            <p>
              Supported payment methods include UPI (Google Pay, PhonePe, Paytm, BHIM), Credit Cards, Debit Cards, Net Banking, and Wallets. Pop Culture never captures, stores, or processes sensitive card security PINs or CVVs on its local infrastructure.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 5 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">5. Shipping, Returns &amp; Cancellation Policies</h2>
            <p>
              Our shipping procedures, delivery timeframes, cancellation protocols, and refund mechanisms are strictly governed by our dedicated policies:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm font-semibold text-[#522C28]/80">
              <li>
                <Link href="/shipping-policy" className="text-[#D73B3A] underline font-bold">Shipping Policy</Link> — Pan-India courier transit times, same-day dispatch terms, and delivery fees.
              </li>
              <li>
                <Link href="/refund-policy" className="text-[#D73B3A] underline font-bold">Refund &amp; Return Policy</Link> — 48-hour transit damage claims, non-returnability of opened food packets, and 5–7 working days refund timelines.
              </li>
            </ul>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 6 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">6. Food Quality &amp; FSSAI Compliance</h2>
            <p>
              Pop Culture takes food hygiene and safety with the utmost seriousness. Our foxnut (makhana) snacks are slow-roasted in sanitary, food-grade manufacturing units under stringent quality supervision in adherence to Food Safety and Standards Authority of India (FSSAI) standards.
            </p>
            <p className="text-xs text-[#522C28]/70">
              Please inspect the ingredient declarations and allergen callouts on each product page or physical packaging before consumption, particularly if you have specific food sensitivities.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 7 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">7. Fox Runner Monthly Hamper Contest</h2>
            <p>
              The Fox Runner game available on our website is a promotional monthly score contest. Any customer can play for fun. Registered users who record verified runs qualify for the monthly leaderboard. The player holding the highest score at the end of each calendar month will be awarded a curated Pop Culture Snack Hamper. Pop Culture reserves the right to disqualify automated scripts, botting, or fraudulent score manipulations.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 8 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">8. Intellectual Property</h2>
            <p>
              All content on this website—including logos, trademarks (&ldquo;Pop Culture&rdquo;), mascot illustrations (&ldquo;Fox Mascot&rdquo;), packaging artwork, product photographs, digital typography, and website code—is the proprietary intellectual property of Pop Culture Snacks and protected under applicable Indian and international copyright and trademark laws.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 9 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">9. Limitation of Liability &amp; Force Majeure</h2>
            <p>
              To the maximum extent permitted by applicable Indian law, COREPINE VENTURES LLP shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website or delayed delivery caused by events beyond our reasonable control (including natural disasters, strikes, lockdowns, or carrier disruptions). Our aggregate liability for any order-related claim shall not exceed the amount paid by you for that order.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 10 */}
          <section className="space-y-2">
            <h2 className="font-display text-xl uppercase text-[#25100E]">10. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms &amp; Conditions and any dispute or claim arising out of your purchase or use of the website shall be governed by and construed in accordance with the laws of <strong>India</strong>. The courts at <strong>Darjeeling / Siliguri, West Bengal</strong> shall have exclusive jurisdiction over all matters arising hereunder.
            </p>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 10 */}
          <section className="space-y-3">
            <h2 className="font-display text-xl uppercase text-[#25100E]">10. Grievance Redressal Officer</h2>
            <p>
              In compliance with the Information Technology Act, 2000 and the Consumer Protection (E-Commerce) Rules, 2020, the contact details of the Grievance Officer are set forth below:
            </p>
            <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-[#522C28]/15 space-y-1.5 text-xs sm:text-sm font-semibold">
              <p><span className="text-[#522C28]/60 uppercase font-black text-[11px] block">Entity Name</span> COREPINE VENTURES LLP (Brand: Pop Culture Snacks)</p>
              <p><span className="text-[#522C28]/60 uppercase font-black text-[11px] block">GSTIN</span> 19AAXFC0336J1Z2</p>
              <p><span className="text-[#522C28]/60 uppercase font-black text-[11px] block">Principal Registered Address</span> Ghoshpukur Kharibari Road, Near Dhamvita Bus Stand, Village Dhamvita, PO Buraganj, Foudigachh, District Darjeeling, West Bengal - 734434, India</p>
              <p><span className="text-[#522C28]/60 uppercase font-black text-[11px] block">Email</span> <a href="mailto:contact@snackpopculture.com" className="text-[#D73B3A] underline">contact@snackpopculture.com</a></p>
              <p><span className="text-[#522C28]/60 uppercase font-black text-[11px] block">Helpline</span> +91 90023 88080 (Monday – Saturday, 10:00 AM – 6:00 PM IST)</p>
            </div>
          </section>

          <hr className="border-[#522C28]/10" />

          {/* Section 11 */}
          <section className="space-y-3">
            <h2 className="font-display text-xl uppercase text-[#25100E]">11. Fox Runner Monthly Hamper Contest Rules</h2>
            <p>
              Participation in the Fox Runner game leaderboard on <strong>snackpopculture.com</strong> is free and open to residents of India aged 18 years or older (or with parental/guardian consent) with a verified Pop Culture account.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm font-semibold text-[#522C28]/80">
              <li><strong>Leaderboard &amp; Qualification:</strong> Only scores recorded while signed in to a valid account qualify for the monthly leaderboard. Automated scripts, score tampering, or multiple-account abuse will result in disqualification.</li>
              <li><strong>Winner Selection &amp; Notification:</strong> At the end of each calendar month, eligible top-ranked players are verified and contacted within 5 business days via their registered email address and/or phone number.</li>
              <li><strong>Prize Dispatch:</strong> Winners must confirm a serviceable Indian delivery address within 7 days of notification. Complimentary Pop Culture snack hampers are dispatched free of charge via Shiprocket within 5–7 business days of address confirmation. Prizes are non-transferable and cannot be exchanged for cash.</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
