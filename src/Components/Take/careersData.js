/* Open roles on the Careers page. To add a role, copy one block and change it.
   team: 'Development' | 'Designing' | 'Marketing' (the filter buttons at the top of the list)
   type: shown in the small pill (e.g. 'Full-Time', 'Internship') */

const socialMediaDetails = {
  roles: [
    ['Content Planning & Strategy', 'Plan and manage social media calendars across Instagram, LinkedIn, Facebook, and other platforms.'],
    ['Content Creation', 'Create engaging posts, reels, stories, carousels, and other social media content.'],
    ['Social Media Management', 'Manage daily publishing, scheduling, and consistency across all social channels.'],
    ['Community Engagement', 'Respond to comments, messages, and audience interactions while building meaningful connections.'],
    ['Trend Research', 'Stay updated with trending topics, hashtags, formats, and platform updates to create relevant content.'],
    ['Performance Tracking', 'Monitor engagement, reach, impressions, and follower growth to measure content performance.'],
    ['Campaign Execution', 'Support and execute social media campaigns, collaborations, and promotional activities.'],
    ['Cross-Team Collaboration', 'Work closely with designers, content creators, and marketing teams to bring creative ideas to life.'],
  ],
  lookingFor: [
    'Strong understanding of major social media platforms.',
    'Good communication and copywriting skills.',
    'Creative thinking and an eye for engaging content.',
    'Familiarity with social media management and analytics tools.',
    'Ability to multitask and meet deadlines.',
    'Passion for digital trends, storytelling, and content creation.',
  ],
  bonus: 'Experience with Canva, Meta Business Suite, Instagram Insights, and basic video editing.',
};

export const jobs = [
  {
    id: 'social-media-executive',
    title: 'Social Media Executive',
    team: 'Marketing',
    type: 'Full-Time',
    summary: "We're looking for a creative Social Media Executive to create engaging content, drive growth, and build our digital presence.",
    ...socialMediaDetails,
  },
  {
    id: 'social-media-executive-intern',
    title: 'Social Media Executive',
    team: 'Marketing',
    type: 'Internship',
    summary: "We're looking for a creative Social Media Executive to create engaging content, drive growth, and build our digital presence.",
    ...socialMediaDetails,
  },
];

export const teams = ['Development', 'Designing', 'Marketing'];

/* Where applications go.
   Google Sheet: paste the Apps Script "Web app" address here (see tools/careers-apps-script.gs);
   each application then becomes a row in the sheet and the résumé is saved to Google Drive.
   Left empty, the form uses the email sender instead (api/apply.js, needs the Gmail App Password in Vercel). */
export const APPLY_SHEET_URL = '';
