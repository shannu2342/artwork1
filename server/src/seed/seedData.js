const siteConfig = {
  organizationName: 'Limitless Art',
  tagline:
    'Empowering specially-abled children through art and skill development',
  founder: 'Parul Phoughat',
  contactPhone: '9654168888',
  contactEmail: 'limitlessart.org@gmail.com',
  instagram: 'limitlessart_org',
  logo: '/assets/media/logo-limitless.png',
  heroTitle: 'Art, confidence, and independence for every child',
  heroSubtitle:
    'Inclusive workshops, structured courses, and compassionate mentoring designed around each child\'s strengths.',
  heroImage: '/assets/media/hero-mentor-child.jpg',
  registrationIntro:
    'Register your child to join workshops, courses, and guided skill-development programs.',
};

const sections = [
  {
    key: 'who-we-are',
    title: 'Who We Are',
    subtitle: 'An inclusive organisation focused on ability-first learning',
    description:
      'Limitless Art is dedicated to nurturing the abilities of specially-abled children through art and practical skill learning. We identify each child\'s interests and tailor experiences that build creative competence, emotional resilience, and practical abilities.',
    image: '/assets/media/about-session.jpg',
    highlights: [
      'Individual interest-based pathways',
      'Supportive and confidence-focused environment',
      'Practical opportunities through portfolio development',
    ],
    cards: [
      {
        title: 'Limited Access',
        description:
          'Many children lack structured creative or vocational programs designed for their needs.',
      },
      {
        title: 'Low Recognition',
        description:
          'Platforms to discover and showcase talent are often limited, reducing visibility and opportunity.',
      },
      {
        title: 'Emotional Barriers',
        description:
          'Without guidance, emotional expression and confidence building remain major challenges.',
      },
    ],
    ctaText: 'Help us create a future where every child can grow through creativity.',
    displayOrder: 1,
  },
  {
    key: 'what-we-do',
    title: 'What We Do',
    subtitle: 'Structured programs that combine art and emotional support',
    description:
      'Our approach blends technical art training with ongoing emotional and behavioural guidance. Every learning journey is adapted to each child\'s comfort and strengths.',
    image: '/assets/media/approach.jpg',
    highlights: [
      'Observe & Interact',
      'Identify Interests',
      'Skill Building',
      'Emotional Support',
      'Portfolio Creation',
    ],
    cards: [
      {
        title: 'Art Workshops',
        description:
          'Short, hands-on sessions focused on creativity, engagement, and confidence building.',
      },
      {
        title: 'Pilot Programs',
        description:
          'Collaborations with schools and NGOs to introduce structured learning and measure outcomes.',
      },
      {
        title: 'Structured Art Courses',
        description:
          'Progressive modules that teach drawing, painting, and craft skills in accessible formats.',
      },
      {
        title: 'Psychological Support',
        description:
          'Ongoing emotional and behavioural guidance for comfortable, confidence-focused learning.',
      },
    ],
    ctaText: 'From care to capability to opportunity, we support the full journey.',
    displayOrder: 2,
  },
  {
    key: 'mission-vision',
    title: 'Mission & Vision',
    subtitle: 'Building an inclusive creative ecosystem',
    description:
      'We empower specially-abled children to learn, grow, showcase talent, and earn from their creativity.',
    image: '/assets/media/mission-vision.jpg',
    highlights: [
      'Confidence and independence through compassionate education',
      'Global inclusive platform for specially-abled artists',
      'Pathways for showcasing and earning',
    ],
    cards: [
      {
        title: 'Mission',
        description:
          'To empower specially-abled children by developing artistic skills, confidence and independence through structured, compassionate art education.',
      },
      {
        title: 'Vision',
        description:
          'To build a global inclusive platform where specially-abled artists can learn, grow, showcase their talent, and earn from their creativity.',
      },
    ],
    ctaText: 'Inclusion is not a feature, it is the foundation.',
    displayOrder: 3,
  },
  {
    key: 'about-team',
    title: 'About Our Team',
    subtitle: 'Art educators and mental health support working together',
    description:
      'Our team combines curriculum design, hands-on art mentorship, and psychological support to create trauma-informed, confidence-building experiences.',
    image: '/assets/media/team-founder.jpg',
    highlights: [
      'Founder-led strategic direction',
      'Accessibility-first art mentorship',
      'Holistic support model',
    ],
    cards: [],
    ctaText: 'We collaborate to help every child thrive with dignity and joy.',
    displayOrder: 4,
  },
];

const team = [
  {
    name: 'Parul Phoughat',
    role: 'Founder',
    bio: 'Leads vision, designs curriculum, and manages partnerships and program development.',
    image: '/assets/media/team-founder.jpg',
    displayOrder: 1,
  },
  {
    name: 'Core Faculty Mentor',
    role: 'Art Teacher',
    bio: 'Delivers workshops, adapts techniques for accessibility, and mentors students in creative skills.',
    image: '/assets/media/team-art-teacher.jpg',
    displayOrder: 2,
  },
  {
    name: 'Clinical Support Specialist',
    role: 'Psychologist',
    bio: 'Provides emotional support, behaviour strategies, and ensures learning is trauma-informed and confidence-building.',
    image: '/assets/media/team-psychologist.jpg',
    displayOrder: 3,
  },
];

const gallery = [
  {
    title: 'Creative Circle Session',
    category: 'Workshop',
    description: 'Children engaging in guided collaborative drawing.',
    image: '/assets/media/gallery-1.jpg',
    eventDate: '2025-09-14T00:00:00.000Z',
    isFeatured: true,
  },
  {
    title: 'One-on-One Mentoring',
    category: 'Mentoring',
    description: 'Facilitator-led personalised skill guidance.',
    image: '/assets/media/gallery-2.jpg',
    eventDate: '2025-10-21T00:00:00.000Z',
    isFeatured: true,
  },
  {
    title: 'Colour Exploration Workshop',
    category: 'Workshop',
    description: 'Young learners exploring paint and pattern activities.',
    image: '/assets/media/gallery-3.jpg',
    eventDate: '2025-11-02T00:00:00.000Z',
    isFeatured: false,
  },
  {
    title: 'Skill Practice Hour',
    category: 'Course',
    description: 'Hands-on art practice focused on confidence and routine.',
    image: '/assets/media/gallery-4.jpg',
    eventDate: '2025-12-12T00:00:00.000Z',
    isFeatured: false,
  },
  {
    title: 'Exhibition Preparation',
    category: 'Portfolio',
    description: 'Students preparing selected works for public display.',
    image: '/assets/media/gallery-5.jpg',
    eventDate: '2026-01-10T00:00:00.000Z',
    isFeatured: true,
  },
  {
    title: 'Focused Painting Practice',
    category: 'Skill Building',
    description: 'Detailed painting sessions building concentration and expression.',
    image: '/assets/media/gallery-6.jpg',
    eventDate: '2026-01-30T00:00:00.000Z',
    isFeatured: false,
  },
];

const workshops = [
  {
    title: 'Weekend Inclusive Art Lab',
    summary: 'A confidence-focused workshop blending drawing and craft basics.',
    description:
      'Small-batch workshop with adaptive teaching methods, emotional support check-ins, and portfolio-ready outputs.',
    venue: 'Delhi NCR Community Studio',
    scheduleDate: '2026-04-11T09:30:00.000Z',
    seats: 20,
    image: '/assets/media/workshop-1.jpg',
    isActive: true,
  },
  {
    title: 'Expression Through Colours',
    summary: 'Creative expression sessions for emotional confidence building.',
    description:
      'Guided exercises designed with a psychologist and art mentor to support emotional communication through art.',
    venue: 'Partner School Campus',
    scheduleDate: '2026-04-26T10:00:00.000Z',
    seats: 24,
    image: '/assets/media/workshop-2.jpg',
    isActive: true,
  },
  {
    title: 'Portfolio & Showcase Preparation',
    summary: 'Build and refine artworks for exhibitions and showcases.',
    description:
      'For students ready for advanced output: composition feedback, finishing techniques, and showcase planning.',
    venue: 'Limitless Art Learning Hub',
    scheduleDate: '2026-05-09T11:00:00.000Z',
    seats: 16,
    image: '/assets/media/workshop-3.jpg',
    isActive: true,
  },
];

const posts = [
  {
    title: 'Impact Snapshot: Confidence & Expression',
    excerpt:
      'Students are showing stronger self-expression and pride in their creative work.',
    content:
      'Regular participation in structured sessions has helped children communicate ideas better and engage more confidently in group activities.',
    image: '/assets/media/post-impact.jpg',
    tags: ['impact', 'confidence'],
    isPublished: true,
  },
  {
    title: 'New School Collaboration Program Announced',
    excerpt: 'Limitless Art is expanding pilot collaborations with education partners.',
    content:
      'Our pilot model now includes structured progress tracking, parent touchpoints, and adaptive activity plans for each cohort.',
    image: '/assets/media/post-collaboration.jpg',
    tags: ['collaboration', 'school-partnership'],
    isPublished: true,
  },
  {
    title: 'Volunteer Call: Art Mentors & Support Staff',
    excerpt: 'Join us in supporting inclusive art learning for specially-abled children.',
    content:
      'We welcome volunteers in art facilitation, behavioural support, and event coordination to strengthen workshop delivery.',
    image: '/assets/media/post-volunteer.jpg',
    tags: ['volunteer', 'community'],
    isPublished: true,
  },
];

module.exports = {
  siteConfig,
  sections,
  team,
  gallery,
  workshops,
  posts,
};
