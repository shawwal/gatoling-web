import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, ProsePage } from "@/components/site/prose-page";
import { instructors } from "@/lib/instructors";

export const metadata: Metadata = { title: "Language Instructors", description: "Meet the Gatoling language instructors." };

const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxcGKiGQmyYd6gAQHn2bQo1LqfX7uRGyA3OSgDZaa2VrD2YA/viewform";

export default function InstructorsPage() {
  return (
    <ProsePage>
      <h1>Meet Our Gatoling Language Instructors</h1>
      <p>
        Meet our dedicated team of Gatoling Language Instructors. They are passionate about language learning and committed to helping
        students achieve language mastery.
      </p>

      <h2>Explore Our Instructors</h2>
      <div className="not-prose mt-4 grid gap-4">
        {instructors.map((i) => (
          <div key={i.instructorName} className="flex flex-col gap-4 rounded-2xl border-[2.5px] border-line bg-white p-4 sm:flex-row sm:items-center">
            <Image src={i.avatarPath} alt={i.instructorName} width={88} height={88} className="size-22 rounded-full border-[2.5px] border-line object-cover" />
            <div className="min-w-0">
              <p className="!m-0 text-lg font-semibold !text-ink">{i.instructorName} <span aria-hidden="true">{i.language}</span></p>
              <p className="!m-0 text-sm">Languages: {i.languages}</p>
              <p className="!my-1">{i.personalDescription}</p>
              <a href={i.bookUrl} target="_blank" rel="noreferrer">Instagram page</a>
            </div>
          </div>
        ))}
      </div>

      <h2>Join Our Team</h2>
      <p>
        Do you have a knack for teaching and a love for languages? Become a Gatoling Language Instructor and share your expertise with our
        community of learners. Your name and profile will be featured on our website.
      </p>
      <ButtonLink href={FORM_URL}>Join as an Instructor</ButtonLink>
    </ProsePage>
  );
}
