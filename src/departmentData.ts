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
  { id: 'em', name: 'EM', subtitle: 'Event Management', image: emImage, position: 'center 28%' },
  { id: 'prim', name: 'PR & IM', subtitle: 'Public Relations & Information Management', image: prImage, position: 'center 28%' },
  { id: 'mkt', name: 'MKT', subtitle: 'Marketing', image: mktImage, position: 'center 31%' },
]
import igvImage from '../media/functions/IGV.jpeg'
import ogvImage from '../media/functions/OGV.jpeg'
import igtImage from '../media/functions/IGT.jpeg'
import ogtImage from '../media/functions/OGT.jpeg'
import tmImage from '../media/functions/TM.jpeg'
import fnlImage from '../media/functions/FnL.jpeg'
import bdImage from '../media/functions/BD.jpeg'
import emImage from '../media/functions/EM.jpeg'
import prImage from '../media/functions/PR.jpeg'
import mktImage from '../media/functions/MkT.jpeg'

