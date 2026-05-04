export const mockLeads = [
  { id: 1, name: 'Priya Sharma', role: 'Senior Advocate', city: 'Mumbai', state: 'Maharashtra', practice: 'Corporate', score: 87, source: 'Bar Council', status: 'replied', email: 'priya.sharma@outlook.com', phone: '+91 98765 43210', experience: 9 },
  { id: 2, name: 'Rahul Mehta', role: 'Solo Advocate', city: 'New Delhi', state: 'Delhi NCR', practice: 'IP Law', score: 82, source: 'LinkedIn', status: 'meeting', email: 'rahul.mehta@gmail.com', phone: '+91 87654 32109', experience: 6 },
  { id: 3, name: 'Anjali Krishnan', role: 'Partner', city: 'Bengaluru', state: 'Karnataka', practice: 'Startup Law', score: 91, source: 'LegallyIndia', status: 'converted', email: 'anjali.k@lawchambers.in', phone: '+91 96543 21098', experience: 14 },
  { id: 4, name: 'Vikram Nair', role: 'Solo Advocate', city: 'Chennai', state: 'Tamil Nadu', practice: 'Criminal', score: 62, source: 'IndianKanoon', status: 'contacted', email: 'vikram.nair@yahoo.co.in', phone: '+91 75432 10987', experience: 4 },
  { id: 5, name: 'Sneha Patel', role: 'Associate', city: 'Ahmedabad', state: 'Gujarat', practice: 'Family Law', score: 55, source: 'Google Maps', status: 'new', email: 'sneha.patel@gpml.co.in', phone: '+91 90123 45678', experience: 2 },
  { id: 6, name: 'Arjun Reddy', role: 'Senior Advocate', city: 'Hyderabad', state: 'Telangana', practice: 'Corporate', score: 79, source: 'LinkedIn', status: 'contacted', email: 'arjun.reddy@reddylegal.com', phone: '+91 81234 56789', experience: 11 },
  { id: 7, name: 'Meera Joshi', role: 'Partner', city: 'Pune', state: 'Maharashtra', practice: 'IP Law', score: 88, source: 'Bar Council', status: 'replied', email: 'meera@joshipartners.in', phone: '+91 70345 67890', experience: 12 },
  { id: 8, name: 'Rohan Gupta', role: 'LLB Student', city: 'Delhi', state: 'Delhi NCR', practice: 'General', score: 42, source: 'Internshala', status: 'new', email: 'rohan.gupta2025@nludelhi.ac.in', phone: '+91 93456 78901', experience: 0 },
  { id: 9, name: 'Kavitha Sundaram', role: 'Advocate', city: 'Coimbatore', state: 'Tamil Nadu', practice: 'Civil', score: 58, source: 'Justdial', status: 'contacted', email: 'kavitha.s@gmail.com', phone: '+91 84567 89012', experience: 5 },
  { id: 10, name: 'Nikhil Bansal', role: 'Solo Advocate', city: 'Jaipur', state: 'Rajasthan', practice: 'Corporate', score: 71, source: 'Twitter', status: 'replied', email: 'nikhil.bansal@legalcraft.in', phone: '+91 95678 90123', experience: 7 },
  { id: 11, name: 'Deepika Rao', role: 'Senior Advocate', city: 'Mumbai', state: 'Maharashtra', practice: 'Startup Law', score: 84, source: 'LinkedIn', status: 'meeting', email: 'deepika.rao@rao-legal.com', phone: '+91 76789 01234', experience: 10 },
  { id: 12, name: 'Amit Tiwari', role: 'Partner', city: 'Lucknow', state: 'Uttar Pradesh', practice: 'Criminal', score: 48, source: 'Bar Council', status: 'new', email: 'amit.tiwari@tiwarilaw.in', phone: '+91 67890 12345', experience: 8 },
  { id: 13, name: 'Pooja Menon', role: 'Associate', city: 'Kochi', state: 'Kerala', practice: 'Civil', score: 63, source: 'Instagram', status: 'contacted', email: 'pooja.menon@outlook.com', phone: '+91 88901 23456', experience: 3 },
  { id: 14, name: 'Sanjay Iyer', role: 'LLB Student', city: 'Bengaluru', state: 'Karnataka', practice: 'General', score: 38, source: 'LawSikho', status: 'new', email: 'sanjay.iyer2025@symlaw.ac.in', phone: '+91 99012 34567', experience: 0 },
  { id: 15, name: 'Nandini Kapoor', role: 'Advocate', city: 'New Delhi', state: 'Delhi NCR', practice: 'IP Law', score: 76, source: 'BarBench', status: 'replied', email: 'nandini.kapoor@iplex.in', phone: '+91 80123 45678', experience: 6 },
];

export const sourceStats = [
  { name: 'Bar Council Directories', leads: 182, quality: 88, cost: 'Free', enabled: true, icon: '⚖️', tag: 'Tier 1' },
  { name: 'LinkedIn Sales Navigator', leads: 134, quality: 85, cost: '₹4,500/mo', enabled: true, icon: '💼', tag: 'Tier 1' },
  { name: 'IndianKanoon', leads: 97, quality: 80, cost: 'Free', enabled: true, icon: '📋', tag: 'Tier 1' },
  { name: 'LegallyIndia / BarBench', leads: 63, quality: 75, cost: 'Free', enabled: true, icon: '📰', tag: 'Tier 1' },
  { name: 'Google Maps (Justdial)', leads: 241, quality: 55, cost: 'Apify usage', enabled: true, icon: '🗺️', tag: 'Tier 2' },
  { name: 'Instagram Hashtags', leads: 89, quality: 58, cost: 'Free', enabled: false, icon: '📸', tag: 'Tier 2' },
  { name: 'X / Twitter Bio Search', leads: 54, quality: 52, cost: 'Free', enabled: true, icon: '🐦', tag: 'Tier 2' },
  { name: 'Internshala / LawSikho', leads: 112, quality: 62, cost: 'Free', enabled: true, icon: '🎓', tag: 'Tier 2' },
  { name: 'WhatsApp Legal Groups', leads: 78, quality: 70, cost: 'Manual', enabled: false, icon: '📱', tag: 'Tier 2' },
  { name: 'Telegram Legal Groups', leads: 45, quality: 60, cost: 'Free', enabled: false, icon: '✈️', tag: 'Tier 3' },
  { name: 'Facebook Law Groups', leads: 38, quality: 42, cost: 'Free', enabled: false, icon: '👥', tag: 'Tier 3' },
];

export const pipelineStages = [
  { id: 'new', label: 'New', color: '#6b7a93', bg: '#f0f1f5', count: 189, value: '₹0' },
  { id: 'contacted', label: 'Contacted', color: '#2563eb', bg: '#eff6ff', count: 124, value: '₹0' },
  { id: 'replied', label: 'Replied', color: '#7c3aed', bg: '#f5f3ff', count: 67, value: '₹0' },
  { id: 'meeting', label: 'Meeting Booked', color: '#c9a84c', bg: '#fdf8ec', count: 31, value: '₹0' },
  { id: 'converted', label: 'Converted', color: '#16a34a', bg: '#f0fdf4', count: 18, value: '₹18,000' },
];

export const emailSequences = [
  {
    id: 'lawyers-value',
    name: 'Lawyers — Value Intro',
    target: 'Solo advocates & small firms',
    openRate: 42,
    replyRate: 6.8,
    steps: [
      {
        day: 1,
        channel: 'email',
        subject: '{{first_name}}, quick question about managing {{practice_area}} cases',
        body: `Hi {{first_name}},

Saw you're a {{role}} based in {{city}} — I reach out because most advocates I speak with spend 2–3 hours/day on client follow-ups and document drafting that could be automated.

LawgicHub helps {{practice_area}} lawyers in India cut admin time by 60% using AI-assisted drafting + case management built for Indian courts.

Worth a 10-min call this week?`,
        cta: 'Book a 10-min call →',
      },
      {
        day: 4,
        channel: 'email',
        subject: 'Re: {{first_name}}',
        body: `Just wanted to share — Ravi Sharma, a solo advocate in Pune, saved ₹40,000/month in paralegal costs using LawgicHub.

Happy to share the full case study. Or just 15 minutes to show you the platform?`,
        cta: 'See the case study →',
      },
      {
        day: 9,
        channel: 'linkedin',
        subject: null,
        body: `{{first_name}}, we're onboarding the last 5 advocates from {{city}} this month at 50% off. After that, price goes up.

If automating your {{practice_area}} practice interests you, this is the right time.`,
        cta: 'Grab a slot →',
      },
      {
        day: 14,
        channel: 'email',
        subject: 'Should I close your file? 😄',
        body: `{{first_name}}, I'll stop following up after this — I know you're busy in court.

If LawgicHub ever becomes relevant, here's the link: lawgichub.com

Wishing you a great {{month}}!`,
        cta: null,
      },
    ],
  },
  {
    id: 'students-free',
    name: 'Law Students — Free Access',
    target: 'Final-year LLB / LLM students',
    openRate: 58,
    replyRate: 12.4,
    steps: [
      {
        day: 1,
        channel: 'whatsapp',
        subject: null,
        body: `Hi {{first_name}} 👋 You're in your final year at {{college}}? LawgicHub is giving free 6-month access to final-year LLB students. Helps with legal research, drafting practice, and internship prep. Interested? Reply YES and I'll share the link.`,
        cta: null,
      },
      {
        day: 3,
        channel: 'whatsapp',
        subject: null,
        body: `Still open, {{first_name}} — only 20 slots left for {{college}} batch. Free access + certificate of completion. Reply YES to grab yours.`,
        cta: null,
      },
      {
        day: 7,
        channel: 'email',
        subject: 'Free LawgicHub access — {{college}} batch',
        body: `Hi {{first_name}},

Your classmates from {{college}} are already using LawgicHub to prep for internships and draft research memos.

We're keeping 5 seats open for you — free, no credit card, 6 months full access.`,
        cta: 'Claim your free seat →',
      },
    ],
  },
];

export const activityFeed = [
  { time: '2 min ago', event: 'New lead added', detail: 'Preethi Agarwal via LinkedIn scrape', type: 'lead' },
  { time: '8 min ago', event: 'Email opened', detail: 'Rahul Mehta opened "Value Intro" email', type: 'open' },
  { time: '14 min ago', event: 'Reply received', detail: 'Meera Joshi replied — interested in demo', type: 'reply' },
  { time: '31 min ago', event: 'Lead scored', detail: '47 leads processed, avg score 71', type: 'score' },
  { time: '1 hr ago', event: 'WhatsApp sent', detail: '89 messages delivered via Wati.io', type: 'whatsapp' },
  { time: '2 hrs ago', event: 'Meeting booked', detail: 'Deepika Rao — 15 min slot tomorrow', type: 'meeting' },
  { time: '3 hrs ago', event: 'Converted', detail: 'Anjali Krishnan — ₹1,000/mo plan', type: 'convert' },
  { time: '4 hrs ago', event: 'Scrape complete', detail: 'Bar Council MH: 234 new advocates', type: 'scrape' },
];
