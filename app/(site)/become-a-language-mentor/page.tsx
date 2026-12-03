import type { Metadata } from "next";
import { ButtonLink, ProsePage } from "@/components/site/prose-page";

export const metadata: Metadata = { title: "Become a Language Mentor", description: "Help learners master a language as a Gatoling Language Mentor." };

const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxcGKiGQmyYd6gAQHn2bQo1LqfX7uRGyA3OSgDZaa2VrD2YA/viewform";

export default function MentorPage() {
  return (
    <ProsePage>
      <h1>Join Gatoling as a Language Mentor</h1>
      <h2>Shape the Future of Language Learning</h2>
      <p>
        At Gatoling, we believe that language learning should be an enriching and dynamic experience. We invite language enthusiasts to
        join us in our mission to empower learners worldwide. Become a Gatoling Language Mentor and contribute to the learning journey of
        students while gaining recognition on our platform.
      </p>

      <h2>What Language Mentors Do</h2>
      <ul>
        <li><strong>Share Your Expertise</strong>: Guide learners in mastering the languages you&apos;re passionate about.</li>
        <li><strong>Create Engaging Content</strong>: Develop interactive lessons and materials to make learning enjoyable.</li>
        <li><strong>Foster a Learning Community</strong>: Facilitate discussions, answer questions, and motivate learners.</li>
        <li><strong>Get Recognized</strong>: Your name will be featured on our website as a Gatoling Language Mentor.</li>
      </ul>

      <h2>How to Join</h2>
      <ol>
        <li><strong>Sign Up</strong>: Create a Gatoling Mentor account to get started.</li>
        <li><strong>Build Your Profile</strong>: Showcase your language skills, teaching experience, and your passion for helping others learn.</li>
        <li><strong>Start Teaching</strong>: Connect with students and begin your mentorship journey.</li>
        <li><strong>Get Featured</strong>: Stand out as a Gatoling Language Mentor with your name proudly displayed on our website.</li>
      </ol>

      <h2>Make an Impact</h2>
      <p>
        By becoming a Gatoling Language Mentor, you&apos;ll play a pivotal role in enhancing language learning and cultural understanding.
        Join our vibrant community of educators and enthusiasts, and help shape the future of language education.
      </p>
      <ButtonLink href={FORM_URL}>Join as a Mentor</ButtonLink>
    </ProsePage>
  );
}
