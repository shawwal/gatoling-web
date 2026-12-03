import type { Metadata } from "next";
import { ProsePage } from "@/components/site/prose-page";
import { site } from "@/lib/site";

// This URL is linked from the Gatoling iOS and Android apps and their store listings. Do not move it.
export const metadata: Metadata = { title: "Privacy Policy", description: "How the Gatoling app handles your data." };

export default function PrivacyPolicyPage() {
  return (
    <ProsePage>
      <h1>Privacy Policy</h1>
      <p>Effective Date: October 21st, 2023</p>
      <p><strong>Welcome to Gatoling!</strong></p>
      <p>
        At Gatoling, we value your privacy and are committed to safeguarding your personal information. This Privacy Policy explains how we
        collect, use, and protect your data when you use our mobile application. By using Gatoling, you agree to the terms outlined in this policy.
      </p>

      <h2>Information Collection and Use</h2>
      <h3>Data Storage</h3>
      <p>Gatoling may save certain data, including user preferences and progress, on your device. This data is stored locally and is not shared with third parties.</p>
      <h3>Microphone Access</h3>
      <p>Gatoling may request access to your device&apos;s microphone for pronunciation and speech recognition exercises. Access to the microphone is only used within the app and is not shared externally.</p>

      <h2>Advertising and Analytics</h2>
      <h3>AdMob</h3>
      <p>Gatoling uses the Google AdMob platform to display advertisements within the app. AdMob may collect and use non-personal information, such as device identifiers and user location, to provide relevant ads. For more information on how AdMob handles data, please refer to Google&apos;s Privacy Policy.</p>
      <h3>Analytics</h3>
      <p>Gatoling may use analytics tools to track user behavior within the app. These tools help us understand how users interact with our app and improve the user experience. All data collected is anonymized and used for internal purposes only.</p>

      <h2>Security</h2>
      <p>Gatoling takes the security of your data seriously. We implement industry-standard measures to protect your personal information from unauthorized access or disclosure.</p>

      <h2>Changes to this Privacy Policy</h2>
      <p>Gatoling reserves the right to update this Privacy Policy as needed. Any changes will be posted here, and the effective date will be updated accordingly. We encourage you to review this policy periodically to stay informed of any modifications.</p>

      <h2>Contact Us</h2>
      <p>
        If you have questions or concerns regarding this Privacy Policy or our data practices, please contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>By using Gatoling, you agree to the terms outlined in this Privacy Policy. Thank you for choosing Gatoling as your language-learning app.</p>
    </ProsePage>
  );
}
