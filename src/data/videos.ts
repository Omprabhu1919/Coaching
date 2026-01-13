export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: string;
  lessonId: number;
  order: number;
}

// Sample video data - you can replace these with actual video URLs
// For now, using placeholder video URLs. Replace with your actual video URLs.
export const videos: Video[] = [
  {
    id: "1",
    title: "Introduction to Personal Branding",
    description:
      "Learn the fundamentals of personal branding and why it matters in today's digital world.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    duration: "12:34",
    lessonId: 1,
    order: 1,
  },
  {
    id: "2",
    title: "Defining Your Unique Value Proposition",
    description:
      "Discover how to identify and articulate what makes you uniquely valuable to your audience.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    duration: "15:22",
    lessonId: 2,
    order: 2,
  },
  {
    id: "3",
    title: "Crafting Your Signature Story",
    description:
      "Learn how to structure and tell your personal story in a way that builds trust and authority.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    duration: "18:45",
    lessonId: 3,
    order: 3,
  },
  {
    id: "4",
    title: "Building Your Content Pillars",
    description:
      "Establish the core themes that will guide your content strategy and keep you consistent.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    duration: "20:10",
    lessonId: 4,
    order: 4,
  },
  {
    id: "5",
    title: "LinkedIn Profile Optimization",
    description:
      "Transform your LinkedIn profile into a powerful personal branding tool.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    duration: "14:30",
    lessonId: 5,
    order: 5,
  },
  {
    id: "6",
    title: "Content Strategy & Planning",
    description:
      "Develop a sustainable content system that feels authentic and drives results.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    duration: "16:55",
    lessonId: 6,
    order: 6,
  },
  {
    id: "7",
    title: "Visibility & Networking Tactics",
    description:
      "Learn proven strategies to increase your visibility and build meaningful connections.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    duration: "19:20",
    lessonId: 7,
    order: 7,
  },
  {
    id: "8",
    title: "Measuring Your Brand Impact",
    description:
      "Track and measure the effectiveness of your personal branding efforts.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    duration: "17:40",
    lessonId: 8,
    order: 8,
  },
];

// Helper function to get video by lesson ID
export function getVideoByLessonId(lessonId: number): Video | undefined {
  return videos.find((video) => video.lessonId === lessonId);
}
