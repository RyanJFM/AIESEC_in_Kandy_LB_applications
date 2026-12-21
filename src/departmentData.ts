export type Department = {
  id: string
  name: string
  subtitle: string
  image: string
  position: string
}

export const frontOffice: Department[] = [
  { id: 'igv', name: 'iGV', subtitle: 'Incoming Global Volunteer', image: igvImage, position: 'center 34%' },
  { id: 'ogv', name: 'oGV', subtitle: 'Outgoing Global Volunteer', image: ogvImage, position: 'center 33%' },
  { id: 'igt', name: 'iGT', subtitle: 'Incoming Global Talent / Teacher', image: igtImage, position: 'center 30%' },
  { id: 'ogt', name: 'oGT', subtitle: 'Outgoing Global Talent / Teacher', image: ogtImage, position: 'center 32%' },
]

export const backOffice: Department[] = [
  { id: 'tm', name: 'TM', subtitle: 'Talent Management', image: tmImage, position: 'center 30%' },
  { id: 'fnl', name: 'FnL', subtitle: 'Finance & Legal', image: fnlImage, position: 'center 31%' },
  { id: 'bd', name: 'BD', subtitle: 'Business Development', image: bdImage, position: 'center 30%' },
  { id: 'em', name: 'EM', subtitle: 'Expansions Management', image: emImage, position: 'center 28%' },
  { id: 'prim', name: 'PR & IM', subtitle: 'Public Relations & Information Management', image: prImage, position: 'center 28%' },
  { id: 'mkt', name: 'MKT', subtitle: 'Marketing', image: mktImage, position: 'center 31%' },
]
import igvImage from '../media/functions/IGV.webp'
import ogvImage from '../media/functions/OGV.webp'
import igtImage from '../media/functions/IGT2.jpeg'
import ogtImage from '../media/functions/OGT.webp'
import tmImage from '../media/functions/TM.webp'
import fnlImage from '../media/functions/FnL.webp'
import bdImage from '../media/functions/BD.webp'
import emImage from '../media/functions/EM.webp'
import prImage from '../media/functions/PR.webp'
import mktImage from '../media/functions/MkT.webp'

