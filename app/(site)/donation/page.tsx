import type { Metadata } from "next";
import Image from "next/image";
import { ProsePage } from "@/components/site/prose-page";

export const metadata: Metadata = { title: "Support Gatoling", description: "Help keep Gatoling growing with a donation." };

export default function DonationPage() {
  return (
    <ProsePage>
      <h1>Support Gatoling</h1>
      <h2>Your Contribution Matters</h2>
      <p>
        At Gatoling, we&apos;re on a mission to make language learning accessible and engaging for everyone. Your support can help us
        continue our work and improve the learning experience for users worldwide. If you believe in our mission, we invite you to contribute.
      </p>

      <h2>How to Donate</h2>
      <ol>
        <li><strong>Choose Your Donation Amount</strong>: Every contribution, big or small, makes a difference.</li>
        <li><strong>Payment Options</strong>: You can donate using various methods, including PayPal and even cryptocurrencies.</li>
        <li>
          <strong>Donor Recognition</strong>: As a token of our appreciation, we offer the following benefits to our donors:
          <ul>
            <li><strong>Recognition</strong>: Your name, username, or project name will be displayed on a dedicated page.</li>
            <li><strong>Link Sharing</strong>: You can share a link to your own website, social media profile, or project, displayed alongside your name.</li>
          </ul>
        </li>
      </ol>

      <h2>Make a Difference Today</h2>
      <p>
        Your donation not only helps us improve Gatoling but also supports the language learning community at large.{" "}
        <strong>Click the button below to make your contribution. Thank you for being a part of our journey.</strong>
      </p>
      <div className="mt-6 flex justify-center">
        <a href="https://www.paypal.com/paypalme/shawwalmuhammad" target="_blank" rel="noreferrer" aria-label="Donate with PayPal.me">
          <Image src="/images/pay-palme@2x.png" alt="PayPal.me" width={250} height={98} className="h-auto w-56" />
        </a>
      </div>
    </ProsePage>
  );
}
