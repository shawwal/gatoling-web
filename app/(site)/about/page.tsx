import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/site/prose-page";
import { StoreBadges } from "@/components/site/store-badges";

export const metadata: Metadata = { title: "About", description: "Gatoling is a language-learning app and community." };

export default function AboutPage() {
  return (
    <ProsePage>
      <h1>About Us</h1>
      <h2>Welcome to Gatoling, where language dreams come true!</h2>
      <p>
        At Gatoling, we are more than just an app; we are a thriving language-learning community on a mission to empower language
        enthusiasts and learners worldwide. Our passion for languages drives us, and we are delighted to have you join our journey!
      </p>

      <h3>Our Vision</h3>
      <p>🌍 <strong>Connecting Cultures</strong>: We believe that learning a new language opens doors to diverse cultures and fosters understanding between people from different backgrounds.</p>
      <p>🚀 <strong>Empowering Learners</strong>: Our goal is to provide you with the tools, knowledge, and confidence to master languages with ease.</p>
      <p>🤝 <strong>Building a Global Community</strong>: Gatoling is more than an app; it&apos;s a community of learners and language experts. Join us in building a global network of language enthusiasts.</p>

      <h3>What Makes Gatoling Unique?</h3>
      <p>✨ <strong>850 Common Words</strong>: Gatoling focuses on the 850 most common words, giving you a solid foundation for effective communication.</p>
      <p>📚 <strong>Alphabet Learning</strong>: Our alphabet modules make it easy to grasp the basics.</p>
      <p>📱 <strong>On-the-Go Learning</strong>: Learn anytime, anywhere with our mobile app. Whether you&apos;re on your daily commute or relaxing at home, Gatoling is your language companion.</p>
      <p>💼 <strong>Career Advancement</strong>: Mastering a new language can open doors to exciting career opportunities and personal growth.</p>

      <h3>Join Us and Contribute</h3>
      <p>🌟 <strong>Be a Language Ambassador</strong>: Share your language learning journey, experiences, and tips with our community.</p>
      <p>📢 <strong>Suggest Features</strong>: Have a great idea to enhance Gatoling? We love to hear from our users and continually improve our app.</p>
      <p>🌐 <strong>Spread the Word</strong>: Help us grow by telling your friends, family, and colleagues about Gatoling.</p>

      <h2>Together, We Can Achieve Language Mastery</h2>
      <p>
        Gatoling is more than just an app; it&apos;s a movement. Join us, learn, and inspire others on their language-learning journey.
        Ready to get started? <Link href="/">Join the waitlist</Link> or download the app:
      </p>
      <StoreBadges className="mt-6" />
    </ProsePage>
  );
}
