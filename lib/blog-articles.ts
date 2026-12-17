export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }

export interface BlogArticle {
  slug: string
  title: string
  description: string
  date: string
  readTime: string
  image: string
  imageWidth: number
  imageHeight: number
  blocks: ArticleBlock[]
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "building-a-media-advertising-marketplace",
    title: "Building a Media Advertising Marketplace",
    description:
      "Developed OTZ, a platform connecting brands with media owners through media discovery, campaign planning, and media-buying workflows.",
    date: "Apr 8, 2022",
    readTime: "2min read",
    image: "/assets/framerusercontent.com/images/a70g11CzlnQYCTEi1c802r8x1CE.jpg",
    imageWidth: 4827,
    imageHeight: 3218,
    blocks: [
      {
        type: "p",
        text: "Building a successful digital product requires more than writing code. It involves understanding user needs, designing efficient workflows, and developing systems that solve real-world problems. Through OTZ (Own The Zone), I contributed to building a media advertising marketplace that connects brands with media owners.",
      },
      { type: "h2", text: "What is OTZ?" },
      {
        type: "p",
        text: "OTZ is a media advertising platform designed to simplify the process of discovering advertising opportunities, planning campaigns, and buying media. The platform brings media inventory discovery and campaign workflows into one place, helping brands explore advertising options based on their requirements.",
      },
      { type: "h2", text: "Developing Features That Solve Real Problems" },
      {
        type: "p",
        text: "Working on OTZ involved developing interactive interfaces using Next.js and React, implementing dynamic filters for media categories, locations, industries, pricing, and audience size, and building database-driven workflows using Supabase. I also worked on rule-based recommendations to help users discover relevant advertising inventory.",
      },
      {
        type: "p",
        text: "The experience strengthened my understanding of full-stack development, reusable components, and building practical applications around real user needs.",
      },
    ],
  },
  {
    slug: "developing-end-to-end-web-solutions",
    title: "Developing End-to-End Web Solutions",
    description:
      "Built a responsive website for K.P. Architects with backend APIs, a multi-step enquiry form, email notifications, and an administrative interface.",
    date: "Mar 15, 2022",
    readTime: "2min read",
    image: "/assets/framerusercontent.com/images/SmKpJArNfpH0J4YgHNcqsyxuyEA.jpg",
    imageWidth: 5418,
    imageHeight: 3612,
    blocks: [
      {
        type: "p",
        text: "A business website should do more than present information. It should help visitors understand a company's services, explore its work, and take meaningful action. My work on the K.P. Architects website focused on combining a professional online presence with functional backend capabilities.",
      },
      { type: "h2", text: "From Website Design to Backend Integration" },
      {
        type: "p",
        text: "The project involved developing a responsive website to showcase architectural projects, services, and portfolio information. Beyond the frontend, I implemented backend APIs using Node.js and Express.js to process client enquiries.",
      },
      { type: "h2", text: "Turning Visitors into Enquiries" },
      {
        type: "p",
        text: "I built a multi-step enquiry form to collect project requirements and integrated email notifications with an administrative interface for managing submissions. This created a more structured workflow for handling potential clients.",
      },
      {
        type: "p",
        text: "The project gave me practical experience connecting frontend interfaces with backend services, processing user-submitted data, and building functional websites that support business operations.",
      },
    ],
  },
  {
    slug: "how-can-designers-prepare-for-the-futureleading-technology-events-communities",
    title: "Leading Technology Events & Communities",
    description:
      "Led logistics for a national-level hackathon, coordinated partnerships, and contributed to event operations while serving in leadership roles at college societies.",
    date: "Feb 28, 2022",
    readTime: "2min read",
    image: "/assets/framerusercontent.com/images/iwNXp5FbnVuonnC3boDtFbw8Mk.jpg",
    imageWidth: 5568,
    imageHeight: 3712,
    blocks: [
      {
        type: "p",
        text: "Technology is not just about building software. It is also about bringing people together, exchanging ideas, and creating opportunities for collaboration. My experience as Logistics Lead at the 0xGenIgnite hackathon helped me develop skills beyond programming.",
      },
      { type: "h2", text: "Coordinating a National-Level Hackathon" },
      {
        type: "p",
        text: "From logistics and operational planning to participant coordination, I contributed to the execution of a national-level hackathon. My responsibilities included coordinating participants, mentors, and organizers while supporting sponsorships, partnerships, and promotional campaigns.",
      },
      { type: "h2", text: "Collaboration Beyond the Code" },
      {
        type: "p",
        text: "I also represented the hackathon at Microsoft in the Gurgaon–Noida region and at Google I/O Extended New Delhi at ThoughtWorks. Alongside this experience, my involvement with Genesis and the Aarzo Dramatic Society has strengthened my teamwork, communication, and event-management skills.",
      },
      {
        type: "p",
        text: "These experiences have taught me the importance of ownership, clear communication, and collaboration—qualities I bring to both technical projects and team environments.",
      },
    ],
  },
]

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug)
}
