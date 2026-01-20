export interface InteractionPoint {
    label: string;
    icon?: string; // Placeholder for icon name
}

export interface PhaseData {
    id: string;
    name: string;
    description: string;
    color: string;
    customerGoals: string[];
    touchpoints: InteractionPoint[];
    keyMetrics: string[];
    contentAssets: string[];
    opportunities: string[];
}

export const journeyPhases: PhaseData[] = [
    {
        id: 'awareness',
        name: 'AWARENESS',
        description: 'Researching options',
        color: 'bg-emerald-50 border-emerald-200',
        customerGoals: [
            'Conducts online search',
            'Reads blog posts',
            'Asks peers for advice',
            'Attends conference'
        ],
        touchpoints: [
            { label: 'Search' },
            { label: 'Paid Media' },
            { label: 'Social' },
            { label: 'Conference' },
            { label: 'Website' }
        ],
        keyMetrics: [
            'Impressions (organic & paid)',
            'Clicks',
            'Sessions',
            'Follows, likes, etc.',
            'Gated lead capture'
        ],
        contentAssets: [
            'Blog, social posts, branded research',
            'Marketing emails, white papers',
            'Case studies, webinars'
        ],
        opportunities: [
            'How does the brand address customers\' concerns?'
        ]
    },
    {
        id: 'consideration',
        name: 'CONSIDERATION',
        description: 'Getting educated on services/benefits',
        color: 'bg-sky-50 border-sky-200',
        customerGoals: [
            'Requests info / Pricing',
            'Needs Assessment',
            'Sales Presentation',
            'Shops Competitors'
        ],
        touchpoints: [
            { label: 'Website' },
            { label: 'Email' },
            { label: 'Call' },
            { label: 'Face-to-face' }
        ],
        keyMetrics: [
            'Leads',
            'Opportunity Stages',
            'Website engagement'
        ],
        contentAssets: [
            'Marketing brochures, sales call',
            'Needs assessment',
            'Integration needs analysis',
            'ROI calculator, FAQs'
        ],
        opportunities: [
            'Behavior targeted email with competitive matrix',
            'Low-funnel paid-media',
            'Disqualified lead survey'
        ]
    },
    {
        id: 'convert',
        name: 'CONVERT',
        description: 'Confirming the partnership',
        color: 'bg-orange-50 border-orange-200',
        customerGoals: [
            'Requests Agreement',
            'Signs Agreement',
            'Undergoes Training',
            'Accesses New Account'
        ],
        touchpoints: [
            { label: 'RFP' },
            { label: 'Email' },
            { label: 'Call' },
            { label: 'Face-to-face' }
        ],
        keyMetrics: [
            'Signed agreements',
            'ESP Logins',
            'First purchase/enrollment',
            'Closed/Won Opportunities'
        ],
        contentAssets: [
            'Scripted onboarding welcome email',
            'Sales training',
            'Account management brand'
        ],
        opportunities: [
            'New account welcome series',
            'New account nurture campaign',
            'Newsletter permission campaign'
        ]
    },
    {
        id: 'loyalty',
        name: 'LOYALTY',
        description: 'Continuing to use services & request support',
        color: 'bg-indigo-50 border-indigo-200',
        customerGoals: [
            'Initiates First Test',
            'Makes Payment',
            'Schedules an Account Review',
            'Contacts Customer Support'
        ],
        touchpoints: [
            { label: 'Sales Email' },
            { label: 'Call' },
            { label: 'Face-to-face' },
            { label: 'Marketing Email' }
        ],
        keyMetrics: [
            'Business-specific KPIs',
            'Annual Revenue from account'
        ],
        contentAssets: [
            'Account management',
            'FAQs',
            'Blogs to support ongoing knowledge'
        ],
        opportunities: [
            'LinkedIn Ads for Webinar invites',
            'Dynamic Newsletter Content',
            'Milestone Email (annual summary)'
        ]
    },
    {
        id: 'advocacy',
        name: 'ADVOCACY',
        description: 'Recommending service to colleagues',
        color: 'bg-red-50 border-red-200',
        customerGoals: [
            'Makes an Account Change Request',
            'Reads Blogs and Attends Webinars',
            'Completes a Survey',
            'Rates Services'
        ],
        touchpoints: [
            { label: 'Marketing Emails' },
            { label: 'Referral' }
        ],
        keyMetrics: [
            'Satisfaction Rating',
            'NPS'
        ],
        contentAssets: [
            'Survey'
        ],
        opportunities: [
            'Rating Invite Series',
            'Create process for showcasing testimonials',
            'Rewards Program',
            'Advocacy Forum'
        ]
    }
];
