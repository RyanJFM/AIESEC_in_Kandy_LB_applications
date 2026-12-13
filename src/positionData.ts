export type Position = {
  departmentId: string
  positionId: string
  name: string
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
      'B2C Manager', 'B2B Team Leader', 'CXP Team Leader', 'IR Team Leader',
      'Physical Outreach Team Leader', 'Digital Marketing Team Leader',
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
  'ogv:B2C Manager': 'ogv_b2c_manager',
  'ogv:B2B Team Leader': 'ogv_b2b_team_leader',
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
  })),
)

export function getDepartmentPositions(departmentId: string): Position[] {
  return positions.filter((position) => position.departmentId === departmentId)
}

export function getPosition(departmentId: string, positionId: string): Position | undefined {
  return positions.find((position) => position.departmentId === departmentId && position.positionId === positionId)
}
