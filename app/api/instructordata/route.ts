import { instructors } from "@/lib/instructors";

// Same JSON shape the mobile app has always read from this endpoint.
export function GET() {
  const instructorData = instructors.map((i) => ({
    instructorName: i.instructorName,
    coachTitle: i.coachTitle,
    verified: i.verified,
    accent: i.accent,
    nationality: i.nationality,
    language: i.language,
    bookUrl: i.bookUrl,
    avatarUrl: `https://gatoling.shawwals.com${i.avatarPath}`,
    personalDescription: i.personalDescription,
  }));
  return Response.json({ instructorData });
}
