export const mockData = {
  site: {
    home: {
      title: "The Daily Anirban",
      subtitle: "Department of Mass Communication and Journalism",
      slogan: "INFORM. INSPIRE. INFLUENCE.",
      headerLogoImage: "",
      leftTitle: "The New Generation of DUMCJ",
      leftText: "The 19th batch of the department represents a new wave of storytellers, reporters, researchers, and visual communicators. This site works as a living student newsroom, archive, and public showcase.",
      centerTitle: "অনির্বাণ",
      centerLogoImage: "",
      centerText: "A student-led journalism platform for campus reporting, department features, creative nonfiction, interviews, opinion writing, and multimedia storytelling.",
      rightTitle: "The Legacy of Dhaka University",
      rightText: "The department stands on a long academic and media tradition. The site design follows a poster-editorial visual language inspired by print culture, notice boards, and magazine layouts.",
      groupImage: "assets/img/reference-poster.jpg",
      legacyImage: "assets/img/reference-poster.jpg",
      breakingText: "Admission workshop announced for new students • Student newsroom opens for submissions • Department seminar next Thursday"
    },
    about: {
      history: "Established within the historic academic culture of Dhaka University, the department has contributed to journalism education, research, and media practice for decades.",
      mission: "To develop ethical, critical, and creative media practitioners who serve the public interest.",
      vision: "To become a vibrant student-centered media hub that blends reporting, scholarship, and digital storytelling."
    },
    contact: {
      email: "dailyanirban@example.com",
      phone: "+880 1700 000000",
      address: "Department of Mass Communication and Journalism, University of Dhaka",
      facebook: "https://facebook.com/",
      mapEmbed: "https://www.google.com/maps?q=Dhaka%20University&output=embed"
    }
  },
  categories: [
    { id: "campus", name: "Campus", slug: "campus", description: "Campus news and updates", order: 1 },
    { id: "department", name: "Department", slug: "department", description: "Department activities and notices", order: 2 },
    { id: "events", name: "Events", slug: "events", description: "Programs, workshops and seminars", order: 3 },
    { id: "feature", name: "Feature", slug: "feature", description: "Long-form stories and profiles", order: 4 },
    { id: "opinion", name: "Opinion", slug: "opinion", description: "Opinion, editorial and commentary", order: 5 },
    { id: "notice", name: "Notice", slug: "notice", description: "Official notices", order: 6 }
  ],
  editorial_members: [
    { id: "m1", name: "Farhan Torsha", role: "Student Editor", imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop", order: 1 },
    { id: "m2", name: "Piya", role: "Managing Editor", imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop", order: 2 },
    { id: "m3", name: "Atula", role: "Visual Editor", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop", order: 3 },
    { id: "m4", name: "Anna", role: "Reporter", imageUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=800&auto=format&fit=crop", order: 4 }
  ],
  gallery: [
    { id: "g1", title: "Department Session", imageUrl: "assets/img/reference-poster.jpg", publicId: "demo/reference", createdAt: 1710000000000 },
    { id: "g2", title: "Editorial Meeting", imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop", publicId: "demo/editorial", createdAt: 1711000000000 },
    { id: "g3", title: "Field Reporting Practice", imageUrl: "https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop", publicId: "demo/reporting", createdAt: 1712000000000 }
  ],
  videos: [
    { id: "v1", title: "Student Documentary Showcase", platform: "youtube", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", createdAt: 1713000000000 },
    { id: "v2", title: "Campus Newsroom Tour", platform: "youtube", embedUrl: "https://www.youtube.com/embed/ysz5S6PUM-U", createdAt: 1714000000000 }
  ],
  live_updates: [
    { id: "l1", headline: "Live desk opens rolling coverage of department activities", tag: "Live", body: "Editors are updating this feed with short verified developments from the department and campus.", status: "published", order: 1, createdAt: 1714700000000, updatedAt: 1714700000000 },
    { id: "l2", headline: "Student reporters assigned to workshop and seminar coverage", tag: "Desk", body: "The live layout supports quick updates for ongoing events and newsroom coordination.", status: "published", order: 2, createdAt: 1714705000000, updatedAt: 1714705000000 }
  ],
  notices: [
    { id: "n1", title: "Seminar on Digital Journalism", body: "A departmental seminar on digital journalism will be held on Thursday at 11 AM.", priority: "high", createdAt: 1714500000000 },
    { id: "n2", title: "Submission Call", body: "Students can submit feature stories, photo essays, and opinion pieces for the next issue.", priority: "normal", createdAt: 1714600000000 }
  ],
  news: [
    {
      id: "news1",
      title: "Department launches student-led digital newsroom",
      slug: "department-launches-student-led-digital-newsroom",
      summary: "The newsroom will publish campus reporting, interviews, feature writing, and multimedia stories by students.",
      content: "The Department of Mass Communication and Journalism has officially launched a student-led digital newsroom to encourage campus reporting and editorial collaboration.

The platform will feature news, long-form stories, interviews, opinion writing, and visual storytelling. Faculty members said the initiative is intended to connect classroom learning with hands-on journalistic practice.

Students will be able to publish under multiple editorial desks including campus, department, feature, and opinion.",
      coverImage: "assets/img/reference-poster.jpg",
      category: "Department",
      author: "News Desk",
      featured: true,
      status: "published",
      embedUrl: "",
      createdAt: 1715000000000,
      updatedAt: 1715000000000
    },
    {
      id: "news2",
      title: "Workshop trains students in mobile journalism and field reporting",
      slug: "workshop-trains-students-in-mobile-journalism-and-field-reporting",
      summary: "Participants learned interview framing, mobile shooting, sound capture, and fast turnaround storytelling.",
      content: "A one-day practical workshop introduced students to mobile journalism workflows for field reporting.

Sessions covered smartphone framing, audio gathering, story structure, fact-checking, and quick edit techniques suitable for breaking and campus stories.

Organizers said more skill-based newsroom workshops will follow.",
      coverImage: "https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop",
      category: "Events",
      author: "Campus Reporter",
      featured: true,
      status: "published",
      embedUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
      createdAt: 1715500000000,
      updatedAt: 1715500000000
    },
    {
      id: "news3",
      title: "Students discuss ethics, AI, and verification in new media",
      slug: "students-discuss-ethics-ai-and-verification-in-new-media",
      summary: "An open discussion examined misinformation, deepfakes, newsroom pressure, and audience trust.",
      content: "Students from different batches joined an open discussion on ethics, AI-generated content, and verification challenges in digital reporting.

Participants emphasized the importance of source checking, transparent newsroom practices, and audience trust in the age of algorithmic distribution.",
      coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      category: "Campus",
      author: "Opinion Desk",
      featured: false,
      status: "published",
      embedUrl: "",
      createdAt: 1715800000000,
      updatedAt: 1715800000000
    },
    {
      id: "news4",
      title: "Why student journalism matters more than ever",
      slug: "why-student-journalism-matters-more-than-ever",
      summary: "Editorial reflection on reporting culture, accountability, and learning by publishing.",
      content: "Student journalism is not only a training ground; it is also a public service.

When students report on their own campuses, departments, and communities, they produce records that might otherwise disappear. That makes student publications important as both practice and archive.",
      coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
      category: "Opinion",
      author: "Editorial Board",
      featured: false,
      status: "published",
      embedUrl: "",
      createdAt: 1716000000000,
      updatedAt: 1716000000000
    }
  ]
};
