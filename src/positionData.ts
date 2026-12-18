export type Position = {
  departmentId: string
  positionId: string
  name: string
  sourceName: string
  listingSuffix?: string
  jobDescription?: string[]
}

type DepartmentPositionList = {
  departmentId: string
  positions: string[]
}

const currentPositions: DepartmentPositionList[] = [
  {
    departmentId: 'igv',
    positions: [
      'LCVP iGV B2B', 'Manager iGV B2B',
      'Team Leader – Opportunity Expansion (Team 1 & Team 2)', 'Member – iGV B2B (x8 total)',
      'iGV Marketing Team Leader (01)', 'Matching Manager (01)', 'IR Manager (01)',
      'VD Team Leader', 'Matching Team Leader (02)', 'IR Team Leader (02)',
    ],
  },
  {
    departmentId: 'ogv',
    positions: [
      'B2C & B2B Manager',
      'B2C TL Digital Marketing (National)',
      'B2C TL Digital Marketing (Internal)',
      'B2C TL Physical Outreach',
      'B2B TL',
      'PS Manager',
      'CXP Team Leader (x2)',
      'CXP Member (x6 total)',
      'IR Team Leader (x2)',
      'IR Member (x4 total)',
    ],
  },
  {
    departmentId: 'igt',
    positions: [
      'B2B Manager', 'B2B Team Leader (x3)', 'VD Manager', 'Matching Manager',
      'Matching Team Leader (x3)', 'IR Manager', 'IR Team Leader (x2)',
    ],
  },
  {
    departmentId: 'ogt',
    positions: [
      'Campaign Manager', 'IR Manager', 'oGTe TL', 'oGTa TL',
      'IR Calls Member', 'Opportunity Finding Member', 'Customer Relations Member (x2)',
      'oGTa IR Calls Member', 'oGTa Opportunity Finding Member', 'oGTa Customer Relations Member (x2)',
      'oGTe Marketing Team Leader', 'oGTe Marketing Member (x4)',
      'oGTa Marketing Team Leader', 'oGTa Marketing Member (x4)',
    ],
  },
  {
    departmentId: 'tm',
    positions: [
      'TM Manager', 'Data Management Specialist', 'MxP TL (6 members)',
      'Learning & Development TL (4 members)', 'Project Management TL (6 members)',
    ],
  },
  {
    departmentId: 'fnl',
    positions: ['Finance Specialist x2'],
  },
  {
    departmentId: 'bd',
    positions: [
      'BD Manager', 'Product & Development TL (2 members)',
      'Sales & Operations TL (3 members)', 'Account Management TL (4 members)',
    ],
  },
  {
    departmentId: 'em',
    positions: [
      'Expansions Development Manager', 'oGX Specialist', 'Marketing Specialist',
      'TM Specialist', 'PR & BD Specialist',
    ],
  },
  {
    departmentId: 'prim',
    positions: ['Internal PR TL', 'External PR TL', 'IM TL'],
  },
  {
    departmentId: 'mkt',
    positions: [
      'Production Manager', 'MKT Manager', 'Art Director', 'Production Head',
      'Lead Journalist', 'B2B MKT Specialist',
    ],
  },
]

// Keep IDs from the existing approved form inventory where they are defined.
const existingPositionIds: Record<string, string> = {
  'igv:Matching Manager (01)': 'igv_matching_manager',
  'igv:IR Manager (01)': 'igv_ir_manager',
  'igv:VD Team Leader': 'igv_vd_team_leader',
  'igv:Team Leader – Opportunity Expansion (Team 1 & Team 2)': 'igv_opportunity_expansion_tl',
  'igv:Matching Team Leader (02)': 'igv_matching_team_leader',
  'igv:IR Team Leader (02)': 'igv_ir_team_leader',
  'ogv:B2C & B2B Manager': 'ogv_b2c_manager',
  'ogv:B2B TL': 'ogv_b2b_team_leader',
  'ogv:CXP Team Leader': 'ogv_cxp_team_leader',
  'ogv:IR Team Leader': 'ogv_ir_team_leader',
  'ogv:Physical Outreach Team Leader': 'ogv_physical_outreach_tl',
  'ogv:Digital Marketing Team Leader': 'ogv_digital_marketing_tl',
  'igt:B2B Manager': 'igt_b2b_manager',
  'igt:Matching Manager': 'igt_matching_manager',
  'igt:IR Manager': 'igt_ir_manager',
  'igt:VD Manager': 'igt_vd_specialist',
  'igt:B2B Team Leader (x3)': 'igt_b2b_team_leader',
  'igt:Matching Team Leader (x3)': 'igt_matching_team_leader',
  'ogt:Campaign Manager': 'ogt_campaign_manager',
  'ogt:Digital Campaign TL': 'ogt_digital_campaign_tl',
  'ogt:oGTe TL': 'ogt_cr_tl_ogte',
  'ogt:oGTa TL': 'ogt_cr_tl_ogta',
  'prim:Internal IR TL': 'prim_internal_ir_tl',
  'prim:External IR TL': 'prim_external_ir_tl',
  'prim:Media Presenter': 'prim_media_presenter',
  'fnl:Finance Specialist x2': 'fnl_finance_specialist',
}

const jobDescriptions: Record<string, string[]> = {
  'igv:LCVP iGV B2B': [
    'Set the vision and strategy for iGV B2B.',
    'Lead and manage the iGV B2B Manager.',
    'Ensure target achievement and sustainable growth.',
    'Represent iGV B2B in key discussions.',
  ],
  'igv:Manager iGV B2B': [
    'Implement the strategy and drive execution.',
    'Oversee both teams and monitor performance.',
    'Support and develop the Team Leaders.',
  ],
  'igv:Team Leader – Opportunity Expansion (Team 1 & Team 2)': [
    'Lead and guide four members.',
    'Plan and achieve team targets.',
    'Drive outreach and partnership development.',
  ],
  'igv:Member – iGV B2B (x8 total)': [
    'Identify and approach potential organizations.',
    'Support team goals and contribute to targets.',
    'Build strong partnerships for AIESEC.',
  ],
  'tm:TM Manager': [
    'Oversee and coordinate all four branches of the Talent Management function.',
    'Ensure all TLs align with the overall TM direction, goals, and strategies.',
    'Monitor each branch’s progress and ensure assigned responsibilities are fulfilled.',
    'Conduct regular check-ins with TLs, providing guidance and support as needed.',
    'Monitor overall team performance and accountability through the TM Performance Dashboard.',
    'Assist the LCVP TM in planning, reporting, and implementing functional strategies.',
  ],
  'tm:Data Management Specialist': [
    'Maintain and regularly update accurate membership databases and AIESEC email records.',
    'Create surveys, collect responses, and analyze feedback to support decision-making.',
    'Maintain the TM Performance Dashboard, tracking attendance, engagement, participation, retention, and task progress.',
    'Collect, organize, and maintain meeting proofs and other relevant documentation.',
    'Support the LCVP TM with data collection, performance tracking, and reporting.',
    'Keep data accurate, collect and update it monthly on time, organize proofs, and provide meaningful analysis.',
  ],
  'tm:Project Management TL (6 members)': [
    'Organize and coordinate Local Committee Meetings (LCMs), internal summits, and other member-focused events with other functions.',
    'Handle recruitment timelines and monitor recruitment activities.',
    'Oversee the Leadership Body (LB) and coordinate capacity development initiatives.',
    'Coordinate the logistics and execution of learning, engagement, and well-being activities with relevant TLs.',
    'Collect proof of functional and other relevant meetings by the 25th of every month and submit it to the Data Management Specialist.',
    'Encourage active participation in local and national conferences.',
    'Support smooth event execution, participation in LCMs, LB capacity development, and timely meeting-proof submissions.',
  ],
  'tm:MxP TL (6 members)': [
    'Maintain close synergy with the MKT LCVP and Brand/Marketing Team.',
    'Implement and strengthen the existing Recognition and Rewards (RnR) system.',
    'Showcase member achievements, experiences, and success stories externally.',
    'Coordinate membership promotional materials and campaigns with the Brand/Marketing Team.',
    'Collect member testimonials and develop creative engagement initiatives.',
    'Explore innovative strategies, including gamification, to showcase the membership experience.',
    'Deliver consistent recognition, creative membership campaigns, strong MKT synergy, and increased visibility of member experiences on social media.',
  ],
  'tm:Learning & Development TL (4 members)': [
    'Create awareness among members about available AIESEC opportunities and development pathways.',
    'Maintain the monthly engagement and learning activities calendar.',
    'Plan and organize monthly IXP Knowledge Rounds and well-being sessions.',
    'Continue the Scaling Post Series to simplify and communicate AIESEC knowledge effectively.',
    'Continue the Mental Health Boosting Post Series and organize Mind Matters sessions.',
    'Explore mental health webinars with lecturers, professionals, or other relevant resource people.',
    'Plan and implement the Local Education Cycle (LEC).',
    'Identify learning gaps and introduce suitable development initiatives.',
    'Deliver the monthly learning and engagement calendar, Knowledge Rounds, Scaling Post Series, mental well-being initiatives, and LEC to improve AIESEC knowledge among members.',
  ],
  'prim:Internal PR TL': [
    'Lead internal promotional campaigns to increase AIESEC’s visibility.',
    'Build relationships with university societies, clubs, and student communities.',
    'Organize on-campus promotions and awareness campaigns.',
    'Maintain strong relationships with university professionals and the student body.',
  ],
  'prim:External PR TL': [
    'Build relationships with external organizations, NGOs, and companies.',
    'Identify partnership and collaboration opportunities.',
    'Expand AIESEC’s visibility through external outreach.',
    'Manage external stakeholder relationships and follow-ups.',
  ],
  'prim:IM TL': [
    'Design and maintain simple UI/UX websites.',
    'Collect and organize PR-related data.',
    'Coordinate with other functions and keep information updated.',
    'Maintain a Google Drive of important PR documents and resources.',
  ],
  'fnl:Finance Specialist x2': [
    'Assist the LCVP Finance in preparing product internal budgets and finance reports.',
    'Assist the LCVP Finance in recording monthly revenues and expenses.',
    'Maintain finance trackers by collecting invoices and other proof documents.',
    'Assist the LCVP Finance with event transitions and weekly event finance updates.',
    'Coordinate work with the OCVP Finance.',
    'Oversee event finance tracker maintenance.',
    'Guide the OCVP Finance in preparing the Final Event Report.',
    'Maintain inventory and materials records, ensuring proper usage and tracking.',
    'Attend finance and legal team meetings and support finance-related tasks.',
    'Downscale product finance knowledge to members of the relevant function.',
  ],
  'em:Expansions Development Manager': [
    'Act as the direct support and contact point for IG MBs.',
    'Align IG goals with LC strategies and targets.',
    'Assist the LCVP ED with monthly planning, tracking, and performance evaluations for IGs.',
    'Identify key challenges and provide creative solutions for growth and engagement.',
    'Ensure IG members can access AIESEC spaces, education cycles, and recognition systems.',
    'Maintain strong internal communication between the LC and IGs.',
  ],
  'em:oGX Specialist': [
    'Support the attraction processes for exchange participants.',
    'Work closely with IG oGX members to improve follow-up processes.',
    'Track KPIs and performance using trackers and tools.',
    'Assist the LCVP ED in identifying and solving bottlenecks in the function.',
    'Coordinate with the LC B2C and IR departments to support B2C campaigns.',
    'Ensure regular communication and synergy between LC and IG oGX functions.',
  ],
  'em:Marketing Specialist': [
    'Plan and execute creative marketing campaigns to attract exchange participants.',
    'Collaborate with oGX and PD to support conversion-focused promotions.',
    'Guide IGs in creating brand-consistent content and support material approval.',
    'Maintain LC-wide marketing calendars and monitor campaign performance.',
    'Track analytics and provide regular insights to improve strategy.',
    'Support synergy between LC and IG marketing teams through virtual check-ins.',
  ],
  'em:TM Specialist': [
    'Support the newbie recruitment process for initiative groups.',
    'Assist IG MBs in downscaling AIESEC culture, values, and functional knowledge to IGs.',
    'Help organize joint IGMs, inductions, and other member engagement spaces.',
    'Assist the LCVP in tracking IG member performance and engagement.',
    'Coordinate Reward and Recognition initiatives in IGs.',
    'Act as a link between the LC TM team and IGVPs TM.',
  ],
  'em:PR & BD Specialist': [
    'Support brand positioning and communication, partnership visibility, university and community relations, and crisis and reputation management.',
    'Support market and territory management, partnership acquisition, product promotion, revenue growth, and pipeline growth.',
  ],
  'bd:BD Manager': [
    'Role purpose: Manage BD operations and coordinate the teams to achieve term targets, supporting the LCVP with day-to-day activities, team performance, and cross-functional coordination.',
    'Manage and coordinate the three teams under the BD function.',
    'Turn the LCVP’s targets and plans into team-wise action plans.',
    'Monitor each Team Leader’s progress and ensure tasks are completed on time.',
    'Identify business opportunities and support teams in converting them into partnerships.',
    'Monitor the partnership pipeline, sales progress, and revenue generation.',
    'Coordinate with other LCVPs about sponsorship and BD requirements.',
    'Follow up on departmental operations and requirements.',
    'Run regular team meetings and support clear communication across the department.',
    'Identify team challenges and take action to resolve them.',
    'Prepare weekly updates and monthly performance reports for the LCVP.',
    'Support the LCVP with departmental activities and cross-functional responsibilities.',
    'Ensure the three teams work together without overlapping responsibilities.',
    'Follow up with Team Leaders and members, task completion, and deadlines.',
    'Coordinate event-related BD requirements and keep track of departmental progress.',
    'Take ownership of the department, show initiative, and keep the LCVP informed of progress and challenges.',
  ],
  'bd:Product & Development TL (2 members)': [
    'Role purpose: Develop sponsorship packages, partnership proposals, and opportunities that make AIESEC’s offers attractive to potential partners.',
    'Prepare sponsorship packages for general partnerships and individual events.',
    'Develop partnership proposals and pitching decks for different partner requirements.',
    'Identify AIESEC’s offers to companies, including university reach, youth engagement, brand visibility, and promotional opportunities.',
    'Develop sponsorship packages based on event requirements and partner interests.',
    'Prepare stall packages and promotional opportunities for events.',
    'Research companies and industries to identify suitable partnership opportunities.',
    'Explore revenue generation beyond traditional sponsorships.',
    'Work with Sales & Operations to improve proposals based on partner feedback.',
  ],
  'bd:Sales & Operations TL (3 members)': [
    'Role purpose: Identify potential partners, approach organizations, and convert leads into confirmed partnerships, including general partnerships, event sponsorships, and stalls.',
    'Identify potential companies, institutions, SMEs, and other organizations that can support AIESEC activities.',
    'Generate leads for general partnerships and individual events.',
    'Approach potential partners through emails, calls, meetings, and other channels.',
    'Conduct initial discussions and present suitable partnership opportunities.',
    'Follow up with potential partners and convert leads into confirmed deals.',
    'Identify events and opportunities for paid stalls.',
    'Coordinate stall bookings, vendor communication, pricing, and other arrangements.',
    'Maintain an updated database of potential partners and lead progress.',
    'Work with Product & Development to prepare suitable proposals.',
    'Coordinate with Account Management when a partnership is confirmed.',
    'Identify stall opportunities throughout the term and contribute to LC revenue targets.',
  ],
  'bd:Account Management TL (4 members)': [
    'Role purpose: Maintain relationships with partners and ensure AIESEC fulfils its commitments, supporting partner satisfaction and future collaborations.',
    'Maintain regular communication with existing and newly acquired partners.',
    'Build long-term relationships with corporate partners and institutions.',
    'Ensure all agreed sponsorship benefits are delivered.',
    'Coordinate with event OCs and relevant teams to fulfil partner requirements.',
    'Maintain records of partner details, agreements, and commitments.',
    'Collect partner feedback after events and collaborations.',
    'Follow up with previous sponsors about future events and partnerships.',
    'Coordinate post-event appreciation messages and reports.',
    'Identify opportunities to turn event-based sponsors into long-term general partners.',
    'Ensure partners have a good experience working with AIESEC.',
    'Encourage previous sponsors to collaborate again and develop partnerships over time.',
  ],
  'ogt:oGTe Marketing Team Leader': [
    'Guide members in creating posts and video materials for global teaching opportunities.',
    'Create national campaigns.',
    'Look for partnership opportunities.',
  ],
  'ogt:oGTe Marketing Member (x4)': [
    'Create marketing materials to engage applicants for global teaching opportunities.',
  ],
  'ogt:oGTa Marketing Team Leader': [
    'Guide members in creating posts and video materials for global talent opportunities.',
    'Create national campaigns.',
    'Look for partnership opportunities.',
  ],
  'ogt:oGTa Marketing Member (x4)': [
    'Create marketing materials to engage applicants for global talent opportunities.',
  ],
  'ogt:oGTe TL': [
    'Look after the outgoing teaching opportunities.',
    'Maintain clear knowledge of customer relations and international relation procedures, and downscale that knowledge to all four members.',
    'Guide members according to their performance, assigning one to IR calls, one to opportunity finding, and two to the CR process.',
  ],
  'ogt:IR Calls Member': [
    'Take IR calls, build synergy with other LCs, and create partnerships with new LCs according to EP needs and current CVs.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'ogt:Opportunity Finding Member': [
    'Find the most suitable opportunities using the search tool, share them with the B2C team, and synergize with them.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'ogt:Customer Relations Member (x2)': [
    'Contact EPs, match their CVs, and continue the process while synergizing with the IR members.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'ogt:oGTa TL': [
    'Look after the outgoing talent opportunities.',
    'Maintain clear knowledge of customer relations and international relation procedures, and downscale that knowledge to all four members.',
    'Guide members according to their performance, assigning one to IR calls, one to opportunity finding, and two to the CR process.',
  ],
  'ogt:oGTa IR Calls Member': [
    'Take IR calls, build synergy with other LCs, and create partnerships with new LCs according to EP needs and current CVs.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'ogt:oGTa Opportunity Finding Member': [
    'Find the most suitable opportunities using the search tool, share them with the B2C team, and synergize with them.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'ogt:oGTa Customer Relations Member (x2)': [
    'Contact EPs, match their CVs, and continue the process while synergizing with the IR members.',
    'Maintain a clear understanding of the full OGT process and strong synergy with every function.',
  ],
  'igt:B2B Manager': [
    'Coach TLs to meet weekly and term targets and collect updates.',
    'Maintain documentation and oversee the B2B pipeline.',
    'Develop conversion strategies and ensure CRM hygiene.',
    'Collaborate with IR, Marketing, and VD for smooth delivery.',
    'Track market trends and guide sector outreach.',
    'Organize meetings, tracking systems, and upskilling sessions.',
    'Keep in touch with existing B2B partners.',
  ],
  'igt:VD Manager': [
    'Lead EP Buddies across all phases.',
    'Assign buddies, design onboarding, and track satisfaction and feedback.',
    'Train buddies in communication, cultural sensitivity, and emergency handling.',
    'Create engagement spaces and collect and report feedback.',
    'Collaborate with IR and B2B to meet deliverables.',
    'Onboard transferred B2B members during peak season.',
  ],
  'igt:B2B Team Leader (x3)': [
    'Conduct market research, update CRM, and meet weekly targets.',
    'Establish partnerships and keep the team updated.',
    'Train members, downscale knowledge, and maintain synergy with TLs.',
    'Attend bi-weekly LB meetings and contribute strategically.',
    'Oversee internal marketing content and maintain the content bank.',
    'Downscale B2B branding knowledge for campaign support.',
  ],
  'igt:Matching Manager': [
    'Review CVs from EXPA and distribute them to Matching TLs.',
    'Delegate CVs received from IR partners to Matching TLs.',
    'Downscale functional knowledge to the TLs.',
    'Support and motivate TLs, ensuring clarity of tasks and weekly priorities.',
    'Maintain strong communication with B2B partners.',
    'Ensure synergy and alignment with the IR, B2B, and VD departments.',
    'Oversee the full matching pipeline and update the tracker.',
    'Track all ongoing follow-ups and make sure timelines are met.',
    'Analyze matching performance and provide recommendations for better conversions.',
  ],
  'igt:Matching Team Leader (x3)': [
    'Assign CVs to members.',
    'Follow up with members on applicant progress and partner feedback.',
    'Ensure member engagement.',
    'Ensure accurate data handling on trackers.',
    'Communicate with B2B partners to arrange interviews and collect feedback.',
    'Maintain positive relationships with B2B partners for smooth operations.',
    'Report weekly progress, updates, and operational gaps to the Matching Manager.',
  ],
  'igt:IR Manager': [
    'Oversee all IR groups and assign member responsibilities effectively.',
    'Update tracking systems with CVs and opportunities received from IR partners.',
    'Downscale functional knowledge to the TLs.',
    'Support, motivate, and guide the IR TLs and members.',
    'Maintain and strengthen existing IR partnerships through consistent communication.',
    'Analyze IR performance data.',
    'Conduct IR market research and allocate members to reach out to potential IR partners.',
    'Plan and execute IR campaigns.',
    'Ensure synergy with Matching, B2B, and VD departments for smooth EP/OP exchange flow.',
  ],
  'igt:IR Team Leader (x2)': [
    'Organize IR groups and assign outreach or follow-up tasks to members.',
    'Keep members aligned with targets.',
    'Ensure member engagement.',
    'Update trackers with opportunities, CVs, and partner information.',
    'Maintain regular communication with current IR partners for updates and collaboration.',
    'Carry out IR research and support members in reaching out to new potential partners.',
    'Assist the IR Manager with IR campaigns, initiatives, and cross-functional synergy.',
    'Inform the IR Manager of partner concerns on time.',
    'Ensure synergy with Matching TLs to help provide suitable opportunities for applicants.',
  ],
  'igv:iGV Marketing Team Leader (01)': [
    'Create IR attractions in line with the iGV national timeline.',
    'Maintain synergy with IR, B2B, and VD departments.',
    'Create VD showcasing content.',
    'Maintain project booklets.',
    'Lead production of the quarterly IR newsletter.',
    'Take weekly updates from IR teams about their IR marketing material needs.',
    'Actively participate in LB meetings and physical meet-ups.',
    'Create national iCX showcasing campaigns.',
    'Revamp IR attraction materials.',
    'Implement strategies to increase showcasing of projects and VD to IR partners and in the global plenary.',
  ],
  'igv:Matching Manager (01)': [
    'Ensure quick application processing.',
    'Manage member transitions and knowledge downscaling.',
    'Maintain the matching tracker and EP calendar.',
    'Maintain synergy with IR, B2B, and VD departments.',
    'Stay updated on current visa guidelines in the country.',
    'Follow up with Matching TLs and ensure applications are processed.',
    'Get weekly updates from the teams and convey them to the LCVP.',
    'Set goals for TLs and members.',
    'Actively participate in LB meetings and physical meet-ups.',
    'Ensure teams maintain interview logs.',
  ],
  'igv:IR Manager (01)': [
    'Participate in IR analysis.',
    'Raise new IR partnerships.',
    'Guide teams in strengthening current IR partnerships.',
    'Manage member transitions and knowledge downscaling.',
    'Follow up on trackers.',
    'Maintain synergy with the Matching, B2B, and VD departments and the iGV Marketing Team Leader.',
    'Ensure projects are marketed in IR groups.',
    'Organize IR campaigns with the teams.',
    'Set goals for TLs.',
    'Actively participate in LB meetings and physical meet-ups.',
    'Develop strategies to showcase iGV to IR partners.',
  ],
  'igv:Matching Team Leader (02)': [
    'Ensure quick application processing.',
    'Manage member transitions and knowledge downscaling.',
    'Follow up on trackers.',
    'Maintain synergy with IR, B2B, and VD departments.',
    'Stay updated on current visa guidelines in the country.',
    'Conduct matching interviews.',
    'Set goals for members.',
    'Actively participate in LB meetings and physical meet-ups.',
    'Ensure the team maintains interview logs.',
    'Guide members in conducting interviews.',
  ],
  'igv:IR Team Leader (02)': [
    'Raise new IR partnerships.',
    'Guide the team in strengthening current IR partnerships.',
    'Manage member transitions and knowledge downscaling.',
    'Follow up on trackers.',
    'Maintain synergy with the Matching department and the iGV Marketing Team Leader.',
    'Ensure projects are marketed and the quarterly IR newsletter is published in IR groups.',
    'Set goals for members.',
    'Actively participate in LB meetings and physical meet-ups.',
    'Guide members in updating IR presentations.',
    'Train members to take IR calls.',
  ],
  'ogv:PS Manager': [
    'Act as the operational bridge between the LCVP and the two pillars, CXP and IR; track daily funnel health, manage resource allocation, run weekly operational reviews, and resolve bottlenecks.',
  ],
  'ogv:CXP Team Leader (x2)': [
    'Lead EP conversion and customer experience from Sign-up to Complete. Assign leads, coach members on consultations and interviews, oversee OPS, and ensure 100% Standards delivery.',
  ],
  'ogv:CXP Member (x6 total)': [
    'Act as an EP Manager. Contact sign-ups within 24 hours, guide EPs through EXPA applications, prepare them for interviews, track pre-departure logistics and visas, and collect testimonials.',
  ],
  'ogv:IR Team Leader (x2)': [
    'Manage international entity partnerships and supply. Negotiate fast acceptance SLAs, audit host LC quality, align available slots with B2C and B2B campaigns, and handle escalations.',
  ],
  'ogv:IR Member (x4 total)': [
    'Maintain daily communication with partner entities, update Hot Projects trackers for CXP, follow up on pending EP applications and interviews with host LCs, and scout new entity opportunities.',
  ],
  'ogv:B2C & B2B Manager': [
    'Manage, supervise, and align all B2C work.',
    'Plan and initiate digital and physical attraction campaigns along with TLs.',
    'Attend all functional meetings and campaigns.',
    'Carry out continuous market research to identify attraction opportunities.',
    'Maintain a quality promotion calendar.',
    'Assist TLs in managing and updating real-time, standard B2C trackers.',
    'Plan and implement member training and downscale functional knowledge.',
    'Organize member meet-ups and functional meetings.',
    'Conduct monthly O2Os with TLs and teams to support their operations.',
    'Maintain synergy among B2C TLs, the B2B TL, and oGV PS Manager and TLs.',
    'Ensure member expectations are met, track member performance, and implement recognition strategies to boost engagement.',
  ],
  'ogv:B2C TL Digital Marketing (National)': [
    'Execute and timely deliver innovative digital marketing campaigns.',
    'Create promotional content for national campaigns.',
    'Handle experience showcasing for national campaigns based on high-impact testimonials.',
    'Build a quarterly digital roadmap for national attraction surges.',
    'Update the B2C trackers on time.',
    'Conduct member training and downscale functional knowledge to the team.',
    'Delegate the monthly campaigns and review all content created by members.',
    'Maintain a good team bond, and manage and track members.',
    'Maintain good synergy with other B2C TLs, the B2B TL, and the B2C Manager.',
    'Maintain synergy with PS Managers and other TLs and plan experience showcasing campaigns with them.',
    'Maintain proper synergy with the B2C TL Digital Marketing (Internal) in executing campaigns and knowledge downscaling sessions.',
    'Make sure member expectations are met often.',
  ],
  'ogv:B2C TL Digital Marketing (Internal)': [
    'Execute innovative digital marketing campaigns for internal marketing.',
    'Create promotional content for all types of campaigns and functional events.',
    'Synergize with the B2C Outreach TL to organize physical promotional campaigns.',
    'Create promotional materials to boost conversions.',
    'Execute plans for strategic outreach of internal promotional campaigns.',
    'Delegate the monthly campaigns and review all content created by members.',
    'Update the B2C trackers on time.',
    'Conduct member training and downscale functional knowledge to the team.',
    'Maintain a good team bond, and manage and track members.',
    'Maintain proper synergy with the B2C TL Digital Marketing (National) in executing campaigns and knowledge downscaling sessions.',
    'Maintain good synergy with other B2C TLs, the B2B TL, the B2C Manager, the PS Manager, and other TLs.',
    'Maintain strong synergy with the IR TLs to plan marketing campaigns based on weekly IR feedback.',
    'Make sure member expectations are met often.',
  ],
  'ogv:B2C TL Physical Outreach': [
    'Execute physical marketing campaigns with innovative marketing strategies.',
    'Engage in product promotion through event marketing and member engagement.',
    'Identify opportunities and maintain a proper timeline for physical campaigns.',
    'Be responsible for all marketing materials used for physical campaigns.',
    'Actively participate in market research and pitching.',
    'Update the B2C trackers on time.',
    'Conduct member training and downscale functional knowledge to the team.',
    'Maintain a good team bond.',
    'Maintain good synergy with other B2C TLs, the B2B TL, the B2C Manager, PS Managers, and other TLs.',
    'Maintain synergy with CXP TLs to direct leads from physical campaigns.',
    'Make sure member expectations are met often.',
  ],
  'ogv:B2B TL': [
    'Identify potential EEs through market research.',
    'Actively participate in EE raising and related documentation.',
    'Actively participate in account management and the legalities process of EEs.',
    'Oversee IG campaigns.',
    'Coordinate with External Entities (EEs) and Initiative Groups (IGs).',
    'Manage partnerships and ensure expectations are met.',
    'Maintain and update a campaign calendar for IGs.',
    'Update the B2B trackers on time.',
    'Conduct member training and downscale functional knowledge to members.',
    'Maintain good synergy with the B2C teams and the Manager.',
    'Maintain synergy with oGV PS teams.',
    'Maintain a good team bond.',
    'Make sure member expectations are met often.',
  ],
}

const tmGeneralJobDescription = [
  'Assist the LCVP TM with function management, planning, execution, and reporting.',
  'Take ownership of assigned responsibilities and complete tasks accurately and on time.',
  'Check in with members about engagement and their membership experience.',
  'Help organize events and initiatives while encouraging member participation.',
  'Maintain synergy with other functions and support cross-functional initiatives.',
  'Support recruitment OCs alongside the LCVP TM.',
  'Communicate availability, challenges, and delays proactively, and arrange task handovers when needed.',
  'Collaborate across TM branches while remaining accountable for individual responsibilities.',
  'Work as one TM team: communicate proactively, meet agreed deadlines, and support teammates when needed.',
  'Respect academic and personal commitments, communicate unavailability in advance, and arrange handovers for continuity.',
]

function toSlug(value: string): string {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function getPositionLabel(sourceName: string): { name: string; listingSuffix?: string } {
  const countMatch = sourceName.match(/^(.*)\s+\(x(\d+)(?: total)?\)$/i)
  if (countMatch) return { name: countMatch[1], listingSuffix: `x${countMatch[2]}` }

  const memberMatch = sourceName.match(/^(.*)\s+\((\d+) members\)$/i)
  if (memberMatch) return { name: memberMatch[1], listingSuffix: `${memberMatch[2]} members` }

  const numberedMatch = sourceName.match(/^(.*)\s+\((\d{2})\)$/)
  if (numberedMatch) return { name: numberedMatch[1], listingSuffix: `x${Number(numberedMatch[2])}` }

  const teamMatch = sourceName.match(/^(.*)\s+\(Team 1 & Team 2\)$/)
  if (teamMatch) return { name: teamMatch[1], listingSuffix: 'x2' }

  return { name: sourceName }
}

export const positions: Position[] = currentPositions.flatMap(({ departmentId, positions: names }) =>
  names.map((sourceName) => {
    const { name, listingSuffix } = getPositionLabel(sourceName)

    return {
      departmentId,
      positionId: existingPositionIds[`${departmentId}:${sourceName}`] ?? `${departmentId}_${toSlug(sourceName)}`,
      name,
      sourceName,
      listingSuffix,
      jobDescription: departmentId === 'tm'
        ? [...(jobDescriptions[`${departmentId}:${sourceName}`] ?? []), ...tmGeneralJobDescription]
        : jobDescriptions[`${departmentId}:${sourceName}`],
    }
  }),
)

export function getDepartmentPositions(departmentId: string): Position[] {
  return positions.filter((position) => position.departmentId === departmentId)
}

export function getPosition(departmentId: string, positionId: string): Position | undefined {
  return positions.find((position) => position.departmentId === departmentId && position.positionId === positionId)
}
