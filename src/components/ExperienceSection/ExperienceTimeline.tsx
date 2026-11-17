import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Briefcase, Award, Layers, Users, Globe } from "lucide-react";

export const ExperienceTimeline = () => {
  const experienceEvents = [
    {
      year: "Sep 2026",
      title: "Backend Developer (MERN Stack) — Freelance",
      subtitle: "Self-Employed",
      description:
        "Built the backend for a travel-planning platform with three user roles (Traveler, Seller and Admin) using Node.js, Express and MongoDB Atlas, and agreed on API contracts with the frontend developer. Built JWT authentication with bcrypt password hashing, designed the Mongoose schemas for User, Trip, Itinerary, Destination and Activity, moved the frontend's hardcoded destination data into MongoDB with a seed script, built the Destinations API on top of it, and deployed the API on Vercel.",
      icon: <Globe className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "May 2026 (1 month)",
      title: "Junior MERN Stack Developer — Contract",
      subtitle: "Sprouto Group",
      description:
        "Worked across a React.js and Node.js codebase, on both the frontend and backend. Added transactional emails with the Resend API on the Express backend and connected them to the React frontend, fixed the protected-route setup so unauthorized users are blocked, and reduced bundle size with code splitting and more reusable components. Gave and received feedback in regular code reviews.",
      icon: <Layers className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "Nov 2025 – Apr 2026",
      title: "Full Stack Developer — Freelance",
      subtitle: "Self-Employed",
      description:
        "Built and deployed two full-stack products on my own, both live on Vercel. An AI customer support chatbot: a multi-tenant SaaS with Next.js App Router, TypeScript, the Gemini API and MongoDB, with multi-org login through Scalekit and a widget any website can add with one script tag. And a MERN expense tracker with JWT auth, protected routes, full CRUD and an analytics dashboard built with Recharts.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "Oct 2024 – Oct 2025",
      title: "Associate Frontend Developer",
      subtitle: "Deutics Global",
      description:
        "Worked on Camzify, an AI-powered surveillance platform, with React.js and Redux Toolkit. Delivered three role-based interfaces (Admin, Sub-Admin and User) from Figma to production, including video backup management, license plans, AI heat maps, notifications, filtering and pagination. Owned 20+ React components still live in production, integrated 15+ REST APIs with RTK Query with caching that made the app noticeably faster, and cut unnecessary re-renders by about 40% with memoization and better hook patterns. Turned Figma designs into responsive components that matched spacing, colors and design tokens.",
      icon: <Award className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "May 2024 – Oct 2024",
      title: "React.js Intern, then Development Trainee",
      subtitle: "Deutics Global",
      description:
        "Built dynamic features and integrated real APIs in a professional frontend codebase, working alongside senior developers. Learned Redux Toolkit and RTK Query on real tasks and improved my code quality through regular code reviews. Offered a continuing role at the end of the internship, then promoted to Associate Frontend Developer.",
      icon: <Users className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "Jan 2024 – Mar 2024",
      title: "Junior React.js Developer — Part-time",
      subtitle: "ZNZ",
      description:
        "Worked on an interactive e-learning platform in React.js, building reusable components and managing state. Converted Figma designs into clean, responsive interfaces, integrated REST APIs to show dynamic data, and built gig creation, likes, comments and chat. Took part in regular code reviews that improved my code quality and readability.",
      icon: <Users className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "Feb 2022 – Oct 2022",
      title: "React Developer",
      subtitle: "Vvork Cloud Technologies",
      description:
        "My first development job. Built frontend features with React.js and Bootstrap, got solid with JavaScript fundamentals, and learned how production codebases are structured.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-primary" />,
    },
  ];
  return (
    <div id="experience">
      <ScrollTimeline
        events={experienceEvents}
        title="Work Experience"
        subtitle="Building products, solving problems, and delivering results"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
