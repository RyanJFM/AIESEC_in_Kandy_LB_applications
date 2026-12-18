export type Position = {
  departmentId: string
  positionId: string
  name: string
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
      'Matching Manager', 'IR Manager', 'VD Team Leader', 'Opportunity Expansion TL',
      'Matching Team Leader', 'IR Team Leader',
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
    ],
  },
  {
    departmentId: 'igt',
    positions: [
      'B2B Manager', 'Matching Manager', 'IR Manager', 'VD Specialist',
      'B2B Team Leader', 'Matching Team Leader',
    ],
  },
  {
    departmentId: 'ogt',
    positions: [
      'Campaign Manager', 'IR Manager', 'CR Team Leader (oGTe)', 'CR Team Leader (oGTa)',
      'Digital Campaign TL', 'Physical Campaign TL',
    ],
  },
  {
    departmentId: 'tm',
    positions: [
      'TM Manager', 'Data Management TL', 'Project Management TL', 'MxP Showcasing TL',
      'Learning & Development TL',
    ],
  },
  {
    departmentId: 'fnl',
    positions: [
      'iCX Finances Manager', 'oGX Finances Manager', 'Event Operations & Logistics Manager',
      'Finance Education & Legal Operations Manager',
    ],
  },
  {
    departmentId: 'bd',
    positions: [
      'Products & Events Partnership Manager', 'IGs Synergy Specialist', 'Events Partnership TL',
      'Products Partnership TL',
    ],
  },
  {
    departmentId: 'em',
    positions: [
      'EM Manager', 'PR & BD Specialist', 'MKT Specialist', 'TM Specialist', 'oGX Specialist',
    ],
  },
  {
    departmentId: 'prim',
    positions: ['Brand & Content TL', 'Media Presenter', 'Internal IR TL', 'External IR TL'],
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
  'igv:Matching Manager': 'igv_matching_manager',
  'igv:IR Manager': 'igv_ir_manager',
  'igv:VD Team Leader': 'igv_vd_team_leader',
  'igv:Opportunity Expansion TL': 'igv_opportunity_expansion_tl',
  'igv:Matching Team Leader': 'igv_matching_team_leader',
  'igv:IR Team Leader': 'igv_ir_team_leader',
  'ogv:B2C & B2B Manager': 'ogv_b2c_manager',
  'ogv:B2B TL': 'ogv_b2b_team_leader',
  'ogv:CXP Team Leader': 'ogv_cxp_team_leader',
  'ogv:IR Team Leader': 'ogv_ir_team_leader',
  'ogv:Physical Outreach Team Leader': 'ogv_physical_outreach_tl',
  'ogv:Digital Marketing Team Leader': 'ogv_digital_marketing_tl',
  'igt:B2B Manager': 'igt_b2b_manager',
  'igt:Matching Manager': 'igt_matching_manager',
  'igt:IR Manager': 'igt_ir_manager',
  'igt:VD Specialist': 'igt_vd_specialist',
  'igt:B2B Team Leader': 'igt_b2b_team_leader',
  'igt:Matching Team Leader': 'igt_matching_team_leader',
  'ogt:Campaign Manager': 'ogt_campaign_manager',
  'ogt:Digital Campaign TL': 'ogt_digital_campaign_tl',
  'ogt:CR Team Leader (oGTe)': 'ogt_cr_tl_ogte',
  'ogt:CR Team Leader (oGTa)': 'ogt_cr_tl_ogta',
  'prim:Internal IR TL': 'prim_internal_ir_tl',
  'prim:External IR TL': 'prim_external_ir_tl',
  'prim:Media Presenter': 'prim_media_presenter',
}

const jobDescriptions: Record<string, string[]> = {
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

function toSlug(value: string): string {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

export const positions: Position[] = currentPositions.flatMap(({ departmentId, positions: names }) =>
  names.map((name) => ({
    departmentId,
    positionId: existingPositionIds[`${departmentId}:${name}`] ?? `${departmentId}_${toSlug(name)}`,
    name,
    jobDescription: jobDescriptions[`${departmentId}:${name}`],
  })),
)

export function getDepartmentPositions(departmentId: string): Position[] {
  return positions.filter((position) => position.departmentId === departmentId)
}

export function getPosition(departmentId: string, positionId: string): Position | undefined {
  return positions.find((position) => position.departmentId === departmentId && position.positionId === positionId)
}
