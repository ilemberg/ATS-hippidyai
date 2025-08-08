export type Job = {
  title: string
  location: string
  openings: number
  applicants: number
  stageBreakdown: { Applied: number; Screen: number; Interview: number; Offer: number; Hired: number }
  updatedAt: string
}

export type Candidate = {
  name: string
  avatarUrl: string
  role: string
  stage: 'Applied' | 'Screen' | 'Interview' | 'Offer' | 'Hired'
  score: number
  source: 'Referral' | 'LinkedIn' | 'Indeed' | 'Agency' | 'Other'
  lastActivityAt: string
}

export type Task = {
  type: 'Interview' | 'Review' | 'Mention'
  when: string // ISO or relative
  assignee: string
}

export type Activity = {
  icon: string // lucide name
  text: string
  timeAgo: string
}

export const jobs: Job[] = [
  {
    title: 'Frontend Engineer',
    location: 'Remote (UTC-1 to +3)',
    openings: 2,
    applicants: 128,
    stageBreakdown: { Applied: 62, Screen: 28, Interview: 22, Offer: 4, Hired: 2 },
    updatedAt: '2h ago',
  },
  {
    title: 'Product Designer',
    location: 'New York, NY',
    openings: 1,
    applicants: 76,
    stageBreakdown: { Applied: 40, Screen: 18, Interview: 12, Offer: 5, Hired: 1 },
    updatedAt: '1d ago',
  },
  {
    title: 'Sales Operations Manager',
    location: 'Austin, TX',
    openings: 1,
    applicants: 54,
    stageBreakdown: { Applied: 28, Screen: 12, Interview: 10, Offer: 3, Hired: 1 },
    updatedAt: '3d ago',
  },
]

export const candidates: Candidate[] = [
  {
    name: 'Alex Johnson',
    avatarUrl: 'https://i.pravatar.cc/64?img=12',
    role: 'Frontend Engineer',
    stage: 'Interview',
    score: 86,
    source: 'LinkedIn',
    lastActivityAt: '3h ago',
  },
  {
    name: 'Priya Patel',
    avatarUrl: 'https://i.pravatar.cc/64?img=5',
    role: 'Product Designer',
    stage: 'Screen',
    score: 78,
    source: 'Referral',
    lastActivityAt: '5h ago',
  },
  {
    name: 'Diego Garcia',
    avatarUrl: 'https://i.pravatar.cc/64?img=33',
    role: 'Sales Operations Manager',
    stage: 'Applied',
    score: 67,
    source: 'Indeed',
    lastActivityAt: '1d ago',
  },
  {
    name: 'Sofia Anders',
    avatarUrl: 'https://i.pravatar.cc/64?img=24',
    role: 'Frontend Engineer',
    stage: 'Offer',
    score: 92,
    source: 'Referral',
    lastActivityAt: '2d ago',
  },
]

export const tasks: Task[] = [
  { type: 'Interview', when: 'Today 2:00 PM', assignee: 'You' },
  { type: 'Review', when: 'Today 5:00 PM', assignee: 'You' },
  { type: 'Mention', when: 'Tomorrow 10:00 AM', assignee: 'You' },
]

export const activities: Activity[] = [
  { icon: 'UserPlus', text: 'New applicant for Frontend Engineer', timeAgo: '1h' },
  { icon: 'MessageSquare', text: 'Comment from Sam on Priya Patel', timeAgo: '4h' },
  { icon: 'Calendar', text: 'Interview scheduled for Alex Johnson', timeAgo: '1d' },
]

export const pipelineSummary = {
  Applied: 130,
  Screen: 58,
  Interview: 44,
  Offer: 9,
  Hired: 4,
}

export const insights = {
  timeToHireMedianDays: 32,
  topSources: ['Referral', 'LinkedIn', 'Indeed'],
  offerAcceptanceRate: 63,
}


