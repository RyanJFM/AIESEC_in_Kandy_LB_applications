import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import landingArtwork from '../media/landing_page/landing_page2.jpeg'
import frontOfLetterArtwork from '../media/letter/front_of_letter.webp'
import secondFrontOfLetterArtwork from '../media/letter/front_of_letter_2.webp'
import openedLetterArtwork from '../media/letter/opened_letter.webp'
import navigationArtwork from '../media/navigation_bar/navigation_bar_clean.webp'
import fullyScrolledArtwork from '../media/background/fully_scrolled.webp'
import scrollArtwork from '../media/background/scroll.webp'
import scrollStart1Artwork from '../media/background/scroll_start_1.webp'
import scrollStart2Artwork from '../media/background/scroll_start_2.webp'
import scrollStart3Artwork from '../media/background/scroll_start_3.webp'
import orangeOfficeFlag from '../media/flags/office_flag_orange.webp'
import goldOfficeFlag from '../media/flags/office_flag_gold.webp'
import purpleOfficeFlag from '../media/flags/office_flag_purple.webp'
import apurwaPhoto from '../media/member_images_new/Apurwa.webp'
import dihanPhoto from '../media/member_images_new/Dihan.webp'
import dilshiniPhoto from '../media/member_images_new/Dilshini.webp'
import dinujaPhoto from '../media/member_images_new/Dinuja.webp'
import hansaniPhoto from '../media/member_images_new/Hansani.webp'
import hindujjahPhoto from '../media/member_images_new/Hindujjah.webp'
import imarahPhoto from '../media/member_images_new/Imarah3.webp'
import isuruPhoto from '../media/member_images_new/Isuru.webp'
import kavishkaPhoto from '../media/member_images_new/Kavishka.webp'
import lcpPhoto from '../media/member_images_new/LCP2.webp'
import nethmiPhoto from '../media/member_images_new/Nethmi.webp'
import ronethPhoto from '../media/member_images_new/Roneth.webp'
import rusdiPhoto from '../media/member_images_new/Rusdi.webp'
import ryanPhoto from '../media/member_images_new/Ryan.webp'
import tanyaPhoto from '../media/member_images_new/Tanya.webp'
import thaniyaPhoto from '../media/member_images_new/Thaniya3.webp'
import bdTeamStructure from '../media/team_structure/BD.webp'
import emTeamStructure from '../media/team_structure/EM2.webp'
import fnlTeamStructure from '../media/team_structure/FnL.webp'
import marketingTeamStructure from '../media/team_structure/Marketing.webp'
import ogtB2cTeamStructure from '../media/team_structure/OGT B2B & B2C_new.webp'
import ogtPsTeamStructure from '../media/team_structure/OGT PS2.webp'
import ogvPsTeamStructure from '../media/team_structure/OGV PS.webp'
import prImTeamStructure from '../media/team_structure/PR&IM.webp'
import tmTeamStructure from '../media/team_structure/TM.webp'
import igtB2bVdTeamStructure from '../media/team_structure/iGT B2B&VD.webp'
import igtMatchingIrTeamStructure from '../media/team_structure/iGT Matching&IR.webp'
import igvB2bTeamStructure from '../media/team_structure/iGV B2B.webp'
import igvVdTeamStructure from '../media/team_structure/iGV VD.webp'
import igvMatchingIrTeamStructure from '../media/team_structure/iGV matching&IR.webp'
import ogvB2cB2bTeamStructure from '../media/team_structure/oGV B2B & B2C 2.webp'
import { backOffice, frontOffice, type Department } from './departmentData'
import { getDepartmentPositions, getPosition, type Position } from './positionData'

const departments = [...frontOffice, ...backOffice]
const teamStructureImages: Record<string, string> = {
  'igv:b2b': igvB2bTeamStructure,
  'igv:mir': igvMatchingIrTeamStructure,
  'igv:vd': igvVdTeamStructure,
  'ogv:b2b-b2c': ogvB2cB2bTeamStructure,
  'ogv:ps': ogvPsTeamStructure,
  'igt:b2b-vd': igtB2bVdTeamStructure,
  'igt:mir': igtMatchingIrTeamStructure,
  'ogt:b2b-b2c': ogtB2cTeamStructure,
  'ogt:ps': ogtPsTeamStructure,
  tm: tmTeamStructure,
  fnl: fnlTeamStructure,
  bd: bdTeamStructure,
  em: emTeamStructure,
  prim: prImTeamStructure,
  mkt: marketingTeamStructure,
}
const leaderImages: Record<string, string> = {
  Apurwa: apurwaPhoto,
  Dihan: dihanPhoto,
  Dilshini: dilshiniPhoto,
  Dinuja: dinujaPhoto,
  Hansani: hansaniPhoto,
  Hindujjah: hindujjahPhoto,
  Imarah: imarahPhoto,
  Isuru: isuruPhoto,
  Kavishka: kavishkaPhoto,
  Nethmi: nethmiPhoto,
  Roneth: ronethPhoto,
  Rusdi: rusdiPhoto,
  Ryan: ryanPhoto,
  Tanya: tanyaPhoto,
  Thaniya: thaniyaPhoto,
}
const lcvpQuotes: Record<string, string> = {
  Apurwa: 'join the team to secure the sustainable growth of AIESEC in Kandy',
  Kavishka: 'You don’t need to figure out a thousand steps ahead. You just need the courage to say YES to the next one.',
  Thaniya: 'I hope you come with the courage to grow, the passion to empower, and the willingness to make a difference. Let’s make expansion more than growth; let’s make it a story of people, possibilities, and impact.',
  Rusdi: 'Behind every powerful partnership, there’s a superhero making it happen. We are the BD Superheroes!',
  Hansani: 'Create with purpose. Share the impact.',
  Ryan: 'Good communication brings people together.',
  Imarah: 'Every opportunity starts with a conversation.',
  Dihan: 'Build connections that open new doors.',
  Isuru: 'Make every experience meaningful.',
  Roneth: 'Take the first step toward something bigger.',
  Nethmi: 'Help someone take their next big step.',
  Hindujjah: 'Turn potential into possibility.',
  Dilshini: 'Strong connections create lasting impact.',
  Dinuja: 'Find the opportunity in every conversation.',
  Tanya: 'Use your voice to create opportunity.',
}
type Office = { id: string; label: string; leader: string; role: string; motto: string; flag: string; positionNames: string[] }
const officeData: Record<string, Office[]> = {
  igv: [
    { id: 'b2b', label: 'iGV B2B', leader: 'Imarah', role: 'LCVP iGV B2B', motto: 'Forge the Match', flag: orangeOfficeFlag, positionNames: ['Manager iGV B2B', 'Team Leader – Opportunity Expansion (Team 1 & Team 2)'] },
    { id: 'mir', label: 'iGV M & IR', leader: 'Dihan', role: 'LCVP iGV M & IR', motto: 'Bridge New Worlds', flag: purpleOfficeFlag, positionNames: ['iGV Marketing Team Leader (01)', 'Matching Manager (01)', 'IR Manager (01)', 'Matching Team Leader (02)', 'IR Team Leader (02)'] },
    { id: 'vd', label: 'iGV VD', leader: 'Isuru', role: 'LCVP iGV VD', motto: 'Guard the Journey', flag: goldOfficeFlag, positionNames: ['VD Manager', 'EP Experience TL', 'Project Delivery TL', 'Host Family & Partner TL', 'IM & Logistics Specialist'] },
  ],
  ogv: [
    { id: 'b2b-b2c', label: 'oGV B2C & B2B', leader: 'Roneth', role: 'LCVP oGV B2C', motto: 'Answer the Call', flag: purpleOfficeFlag, positionNames: ['B2C & B2B Manager', 'B2C TL Digital Marketing (National)', 'B2C TL Digital Marketing (Internal)', 'B2C TL Physical Outreach', 'B2B TL'] },
    { id: 'ps', label: 'oGV PS', leader: 'Nethmi', role: 'LCVP oGV PS', motto: 'Carry the Banner', flag: goldOfficeFlag, positionNames: ['PS Manager', 'CXP Team Leader (x2)', 'IR Team Leader (x2)'] },
  ],
  igt: [
    { id: 'b2b-vd', label: 'iGT B2B & VD', leader: 'Hindujjah', role: 'LCVP iGT B2B & VD', motto: 'Shape New Frontiers', flag: purpleOfficeFlag, positionNames: ['B2B Manager', 'VD Manager', 'B2B Team Leader (x3)'] },
    { id: 'mir', label: 'iGT M & IR', leader: 'Dilshini', role: 'LCVP iGT M & IR', motto: 'Bridge New Worlds', flag: goldOfficeFlag, positionNames: ['Matching Manager', 'Matching Team Leader (x3)', 'IR Manager', 'IR Team Leader (x2)'] },
  ],
  ogt: [
    { id: 'b2b-b2c', label: 'oGT B2B & B2C', leader: 'Dinuja', role: 'LCVP oGT B2B & B2C', motto: 'Forge the Pact', flag: purpleOfficeFlag, positionNames: ['oGTe Marketing Team Leader', 'oGTa Marketing Team Leader'] },
    { id: 'ps', label: 'oGT PS', leader: 'Tanya', role: 'LCVP oGT PS', motto: 'Carry the Word', flag: goldOfficeFlag, positionNames: ['OGTe PS Team Leader', 'OGTa PS Team Leader'] },
  ],
}
const letterArtwork = [frontOfLetterArtwork, secondFrontOfLetterArtwork, openedLetterArtwork]

function preloadImage(source: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve()
    image.onerror = () => resolve()
    image.src = source
    if (image.complete) resolve()
  })
}

type Route =
  | { page: 'landing' }
  | { page: 'departments' }
  | { page: 'meet-lb' }
  | { page: 'department'; departmentId: string }
  | { page: 'office'; departmentId: string; officeId: string }
  | { page: 'function'; departmentId: string; positionId: string }
  | { page: 'not-found' }

type CourtNavDestination = 'meet-lb' | 'roles' | 'home'

function readRoute(): Route {
  const path = window.location.hash.slice(1) || '/'
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent)

  if (parts.length === 0) return { page: 'landing' }
  if (parts.length === 1 && parts[0] === 'departments') return { page: 'departments' }
  if (parts.length === 1 && parts[0] === 'meet-lb') return { page: 'meet-lb' }
  if (parts.length === 2 && parts[0] === 'department' && departments.some((item) => item.id === parts[1])) {
    return { page: 'department', departmentId: parts[1] }
  }
  if (parts.length === 4 && parts[0] === 'department' && parts[2] === 'office' && departments.some((item) => item.id === parts[1]) && officeData[parts[1]]?.some((office) => office.id === parts[3])) {
    return { page: 'office', departmentId: parts[1], officeId: parts[3] }
  }
  if (parts.length === 3 && parts[0] === 'function' && getPosition(parts[1], parts[2])) {
    return { page: 'function', departmentId: parts[1], positionId: parts[2] }
  }
  return { page: 'not-found' }
}

function useHashRoute(): { route: Route; scrollExiting: boolean } {
  const [route, setRoute] = useState(readRoute)
  const [scrollExiting, setScrollExiting] = useState(false)

  useEffect(() => {
    let displayedRoute = route
    let exitTimer = 0
    const updateRoute = () => {
      const nextRoute = readRoute()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        displayedRoute = nextRoute
        setScrollExiting(false)
        setRoute(nextRoute)
        return
      }

      const hasScroll = displayedRoute.page === 'office' || displayedRoute.page === 'function' || (displayedRoute.page === 'department' && !officeData[displayedRoute.departmentId])
      if (hasScroll) {
        window.clearTimeout(exitTimer)
        setScrollExiting(true)
        exitTimer = window.setTimeout(() => {
          displayedRoute = nextRoute
          setRoute(nextRoute)
          setScrollExiting(false)
        }, 2200)
        return
      }

      displayedRoute = nextRoute
      setRoute(nextRoute)
    }
    window.addEventListener('hashchange', updateRoute)
    return () => {
      window.clearTimeout(exitTimer)
      window.removeEventListener('hashchange', updateRoute)
    }
  }, [route])

  return { route, scrollExiting }
}

function navigate(path: string) {
  window.location.hash = path
}

function CourtNavigation({ onNavigate }: { onNavigate: (destination: CourtNavDestination) => void }) {
  return (
    <nav className="court-navigation" aria-label="Court navigation">
      <img src={navigationArtwork} alt="" aria-hidden="true" />
      <button className="court-flag court-flag--meet" type="button" aria-label="Meet the LB 27.28" onClick={() => onNavigate('meet-lb')}><span aria-hidden="true" /></button>
      <button className="court-flag court-flag--roles" type="button" aria-label="Roles" onClick={() => onNavigate('roles')}><span aria-hidden="true" /></button>
      <button className="court-flag court-flag--home" type="button" aria-label="Home" onClick={() => onNavigate('home')}><span aria-hidden="true" /></button>
    </nav>
  )
}

type LandingLetterPhase = 'idle' | 'flipping' | 'gliding' | 'opened' | 'departing'

function LandingPage({ onApply, onNavigate }: { onApply: () => void; onNavigate: (destination: CourtNavDestination) => void }) {
  const [letterPhase, setLetterPhase] = useState<LandingLetterPhase>('idle')
  const [mobilePanel, setMobilePanel] = useState(0)
  const [letterImagesReady, setLetterImagesReady] = useState(false)
  const letterPreload = useRef<Promise<void> | null>(null)
  const shouldOpenLetter = useRef(false)

  const ensureLetterImages = () => {
    if (!letterPreload.current) {
      letterPreload.current = Promise.all(letterArtwork.map(preloadImage)).then(() => {
        setLetterImagesReady(true)
        if (shouldOpenLetter.current) setLetterPhase('flipping')
      })
    }
    return letterPreload.current
  }

  useEffect(() => {
    // Warm the small, optimized artwork early so a click in the first few
    // seconds can start the animation immediately.
    const timer = window.setTimeout(() => { void ensureLetterImages() }, 300)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 700px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!mobile.matches || reducedMotion.matches) return
    const timer = window.setInterval(() => setMobilePanel((panel) => (panel + 1) % 3), 2000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (letterPhase !== 'opened') return
    const timer = window.setTimeout(() => setLetterPhase('departing'), 3550)
    return () => window.clearTimeout(timer)
  }, [letterPhase])

  useEffect(() => {
    if (letterPhase !== 'departing') return
    const timer = window.setTimeout(onApply, 1150)
    return () => window.clearTimeout(timer)
  }, [letterPhase, onApply])

  const phaseClass = `landing--${letterPhase}`

  return (
    <main className={`landing ${phaseClass}${letterPhase !== 'idle' ? ' landing--letter-active' : ''}`} aria-label="Welcome">
      <CourtNavigation onNavigate={onNavigate} />
      <img
        className="landing-artwork"
        src={landingArtwork}
        alt="An illustrated royal court gathering in Kandy"
        fetchPriority="high"
      />
      <div className={`landing-mobile-panels landing-mobile-panels--${mobilePanel}`} aria-hidden="true">
        <div className="landing-mobile-panel landing-mobile-panel--left" style={{ backgroundImage: `url(${landingArtwork})` }} />
        <div className="landing-mobile-panel landing-mobile-panel--center" style={{ backgroundImage: `url(${landingArtwork})` }} />
        <div className="landing-mobile-panel landing-mobile-panel--right" style={{ backgroundImage: `url(${landingArtwork})` }} />
      </div>
      <div
        className={`landing-letter-flight${letterPhase === 'gliding' || letterPhase === 'opened' || letterPhase === 'departing' ? ' landing-letter-flight--centered' : ''}${letterPhase === 'departing' ? ' landing-letter-flight--departing' : ''}`}
        onTransitionEnd={(event) => {
          if (letterPhase === 'gliding' && event.propertyName === 'top') setLetterPhase('opened')
        }}
      >
        <button
          className="landing-letter-button"
          type="button"
          aria-label="Open the Apply for LB letter"
          disabled={letterPhase !== 'idle'}
          onPointerEnter={() => { void ensureLetterImages() }}
          onFocus={() => { void ensureLetterImages() }}
          onClick={() => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              onApply()
              return
            }
            if (letterImagesReady) setLetterPhase('flipping')
            else {
              shouldOpenLetter.current = true
              void ensureLetterImages()
            }
          }}
        >
          <span
            className={`landing-letter-flip${letterPhase === 'flipping' ? ' landing-letter-flip--turning' : ''}${letterPhase === 'gliding' || letterPhase === 'opened' || letterPhase === 'departing' ? ' landing-letter-flip--front' : ''}`}
            onAnimationEnd={(event) => {
              if (letterPhase === 'flipping' && event.animationName === 'letter-flip-to-front') setLetterPhase('gliding')
            }}
          >
            <img className="landing-letter-face landing-letter-face--back" src={letterImagesReady ? frontOfLetterArtwork : undefined} alt="" />
            <img className="landing-letter-face landing-letter-face--front" src={letterImagesReady ? secondFrontOfLetterArtwork : undefined} alt="" />
          </span>
          <img className="landing-letter-opened" src={letterImagesReady ? openedLetterArtwork : undefined} alt="" />
        </button>
      </div>
    </main>
  )
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="section-heading">
      <span className="heading-rule" aria-hidden="true" />
      <h2>{children}</h2>
      <span className="heading-rule" aria-hidden="true" />
    </div>
  )
}

function ScrollCanvas({ className = '', children, isExiting = false, layout = 'split', label, hideArtwork = false, lcvpName = 'LCVP name', teamStructureImage }: {
  className?: string
  children?: ReactNode
  isExiting?: boolean
  layout?: 'split' | 'full'
  label?: string
  hideArtwork?: boolean
  lcvpName?: string
  teamStructureImage?: string
}) {
  const hasContent = Boolean(children)
  const isSplit = hasContent && layout === 'split'
  const [frame, setFrame] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isRollingAway, setIsRollingAway] = useState(false)
  const [framesReady, setFramesReady] = useState(false)
  const frames = [fullyScrolledArtwork, scrollStart1Artwork, scrollStart2Artwork, scrollStart3Artwork, scrollArtwork]

  useEffect(() => {
    if (hideArtwork) {
      setFramesReady(true)
      return
    }
    let cancelled = false
    const timers: number[] = []
    void preloadImage(frames[0]).then(() => {
      if (cancelled) return
      setFramesReady(true)
      // Prime one animation frame at a time, ahead of its 170 ms transition.
      frames.slice(1).forEach((source, index) => {
        timers.push(window.setTimeout(() => { void preloadImage(source) }, index * 100))
      })
    })
    return () => {
      cancelled = true
      timers.forEach(window.clearTimeout)
    }
  }, [hideArtwork])

  useEffect(() => {
    if (!framesReady) return
    if (hideArtwork) {
      setFrame(4)
      setIsOpen(!isExiting)
      setIsRollingAway(false)
      return
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers: number[] = []
    if (isExiting) {
      setIsOpen(false)
      setIsRollingAway(false)
      if (reducedMotion) {
        setFrame(0)
        setIsRollingAway(true)
        return
      }
      ;[3, 2, 1, 0].forEach((frameIndex, index) => {
        timers.push(window.setTimeout(() => setFrame(frameIndex), 220 + index * 120))
      })
      timers.push(window.setTimeout(() => setIsRollingAway(true), 700))
    } else {
      setFrame(reducedMotion ? 4 : 0)
      setIsOpen(reducedMotion)
      setIsRollingAway(false)
      if (!reducedMotion) {
        ;[1, 2, 3, 4].forEach((frameIndex, index) => {
          timers.push(window.setTimeout(() => setFrame(frameIndex), (index + 1) * 170))
        })
        timers.push(window.setTimeout(() => setIsOpen(true), 680))
      }
    }
    return () => timers.forEach(window.clearTimeout)
  }, [framesReady, isExiting])

  return (
    <section className={`scroll-stage${isOpen ? ' scroll-stage--open' : ''}${isExiting ? ' scroll-stage--exiting' : ''}${isRollingAway ? ' scroll-stage--rolling-away' : ''} ${className}`} aria-label={label ?? (hasContent ? 'Department roles on parchment scroll' : 'Blank application scroll')}>
      {!hideArtwork && <img className="scroll-artwork" src={frames[frame]} alt="" aria-hidden="true" />}
      <div className={`scroll-content${isSplit ? ' scroll-content--split' : ''}${hasContent && layout === 'full' ? ' scroll-content--full' : ''}${isOpen ? ' scroll-content--visible' : ''}`} aria-hidden={!isOpen || !hasContent}>
        {isSplit ? <>
          <section className="scroll-lcvp-side" aria-label="LCVP profile">
            <div className={`lcvp-photo-placeholder${lcvpName === 'Imarah' || lcvpName === 'Thaniya' ? ' lcvp-photo-placeholder--white' : ''}`} aria-label={`${lcvpName} portrait`}>
              {leaderImages[lcvpName] && <img src={leaderImages[lcvpName]} alt={lcvpName} />}
            </div>
            <div className="lcvp-identity">
              <h2>Meet the LCVP</h2>
              <p className="lcvp-name-placeholder">{lcvpName}</p>
              {lcvpQuotes[lcvpName] && <blockquote className="lcvp-quote">{lcvpQuotes[lcvpName]}</blockquote>}
            </div>
            {teamStructureImage && <img className="lcvp-team-structure-image" src={teamStructureImage} alt="Team structure" loading="lazy" decoding="async" />}
          </section>
          <div className="scroll-role-side">{children}</div>
        </> : hasContent ? children : null}
      </div>
    </section>
  )
}

function DepartmentCard({ department, index, onSelect }: { department: Department; index: number; onSelect: () => void }) {
  return (
    <button
      type="button"
      className={`department-card department-card--${department.id}`}
      aria-label={`${department.name} department`}
      style={{ '--card-index': index, '--character-position': department.position } as CSSProperties}
      onClick={onSelect}
    >
      <img src={department.image} alt="" className="card-character" loading="lazy" />
      <div className="card-nameplate card-nameplate--capsule">
        <span>{department.name}</span>
      </div>
      <div className="card-nameplate card-nameplate--title">
        <span>{department.id === 'prim' ? <>Public relations &<br className="desktop-line-break" />Information Management</> : department.subtitle}</span>
      </div>
    </button>
  )
}

function DepartmentSelection({ onSelectDepartment, onNavigate }: { onSelectDepartment: (department: Department) => void; onNavigate: (destination: CourtNavDestination) => void }) {
  return (
    <main className="selection selection--departments screen-enter">
      <CourtNavigation onNavigate={onNavigate} />
      <header className="selection-intro">
        <p className="eyebrow">AIESEC IN KANDY · 27.28</p>
        <h1>Find your place in the court</h1>
        <p className="intro-ornament" aria-hidden="true">✦</p>
      </header>
      <section className="department-section" aria-labelledby="front-office-heading">
        <SectionHeading><span id="front-office-heading">Front Office</span></SectionHeading>
        <div className="card-grid front-grid">
          {frontOffice.map((department, index) => <DepartmentCard key={department.id} department={department} index={index} onSelect={() => onSelectDepartment(department)} />)}
        </div>
      </section>
      <section className="department-section back-section" aria-labelledby="back-office-heading">
        <SectionHeading><span id="back-office-heading">Back Office</span></SectionHeading>
        <div className="card-grid back-grid">
          {backOffice.map((department, index) => <DepartmentCard key={department.id} department={department} index={index} onSelect={() => onSelectDepartment(department)} />)}
        </div>
      </section>
      <footer className="selection-footer">AIESEC in Kandy <span aria-hidden="true">✦</span> Leadership Body 27.28</footer>
    </main>
  )
}

type LeaderProfile = { name: string; role: string; image?: string }

const frontOfficeLeaders: LeaderProfile[] = [
  { name: 'Imarah', role: 'LCVP iGV B2B', image: imarahPhoto },
  { name: 'Dihan', role: 'LCVP iGV M & IR', image: dihanPhoto },
  { name: 'Isuru', role: 'LCVP iGV VD', image: isuruPhoto },
  { name: 'Roneth', role: 'LCVP oGV B2B & B2C', image: ronethPhoto },
  { name: 'Nethmi', role: 'LCVP oGV PS', image: nethmiPhoto },
  { name: 'Hindujjah', role: 'LCVP iGT B2B & VD', image: hindujjahPhoto },
  { name: 'Dilshini', role: 'LCVP iGT M & IR', image: dilshiniPhoto },
  { name: 'Dinuja', role: 'LCVP oGT B2B & B2C', image: dinujaPhoto },
  { name: 'Tanya', role: 'LCVP oGT PS', image: tanyaPhoto },
]

const backOfficeLeaders: LeaderProfile[] = [
  { name: 'Apurwa', role: 'LCVP FnL', image: apurwaPhoto },
  { name: 'Kavishka', role: 'LCVP TM', image: kavishkaPhoto },
  { name: 'Thaniya', role: 'LCVP EM', image: thaniyaPhoto },
  { name: 'Rusdi', role: 'LCVP BD', image: rusdiPhoto },
  { name: 'Hansani', role: 'LCVP MKT', image: hansaniPhoto },
  { name: 'Ryan', role: 'LCVP PR & IM', image: ryanPhoto },
]

function LeaderCard({ leader, index, featured = false }: { leader: LeaderProfile; index: number; featured?: boolean }) {
  return (
    <article className={`leader-card${featured ? ' leader-card--featured' : ''}`} style={{ '--card-index': index } as CSSProperties}>
      <div className={`leader-photo-placeholder${leader.name === 'Hindujjah' || leader.name === 'Thaniya' ? ' leader-photo-placeholder--fill' : ''}${leader.name === 'Imarah' || leader.name === 'Thaniya' ? ' leader-photo-placeholder--white' : ''}`} aria-label={`${leader.name} portrait`}>
        {leader.image ? <img src={leader.image} alt={leader.name} /> : <><span aria-hidden="true">✦</span><small>Portrait coming soon</small></>}
      </div>
      <div className="leader-card-caption">
        <h3>{leader.name}</h3>
        <p>{leader.role}</p>
      </div>
    </article>
  )
}

function MeetLBPage({ onNavigate }: { onNavigate: (destination: CourtNavDestination) => void }) {
  return (
    <main className="selection meet-lb-page screen-enter">
      <CourtNavigation onNavigate={onNavigate} />
      <header className="selection-intro">
        <p className="eyebrow">AIESEC IN KANDY · 27.28</p>
        <h1>Meet the Executive Body</h1>
        <p className="intro-ornament" aria-hidden="true">✦</p>
      </header>
      <section className="lcp-section" aria-labelledby="lcp-heading">
        <SectionHeading><span id="lcp-heading">Local Committee President</span></SectionHeading>
        <div className="lcp-card-wrap">
          <LeaderCard leader={{ name: 'Thushanth Sivashanthan', role: 'Local Committee President', image: lcpPhoto }} index={0} featured />
        </div>
      </section>
      <section className="leader-section" aria-labelledby="front-leaders-heading">
        <SectionHeading><span id="front-leaders-heading">Front Office</span></SectionHeading>
        <div className="leader-grid leader-grid--front">
          {frontOfficeLeaders.map((leader, index) => <LeaderCard key={leader.name} leader={leader} index={index} />)}
        </div>
      </section>
      <section className="leader-section leader-section--back" aria-labelledby="back-leaders-heading">
        <SectionHeading><span id="back-leaders-heading">Back Office</span></SectionHeading>
        <div className="leader-grid leader-grid--back">
          {backOfficeLeaders.map((leader, index) => <LeaderCard key={leader.name} leader={leader} index={index + frontOfficeLeaders.length} />)}
        </div>
      </section>
      <footer className="selection-footer">AIESEC in Kandy <span aria-hidden="true">✦</span> Leadership Body 27.28</footer>
    </main>
  )
}

function DepartmentPage({ department, onApply, scrollExiting, onNavigate }: {
  department: Department
  onApply: (position: Position) => void
  scrollExiting: boolean
  onNavigate: (destination: CourtNavDestination) => void
}) {
  const departmentPositions = getDepartmentPositions(department.id)
  const offices = officeData[department.id]
  const [selectedOfficeId, setSelectedOfficeId] = useState<string | null>(null)
  const leaderByDepartment: Record<string, string> = { tm: 'Kavishka', fnl: 'Apurwa', bd: 'Rusdi', em: 'Thaniya', prim: 'Ryan', mkt: 'Hansani' }

  if (offices) return (
    <main className="department-detail department-office-selection" data-department-id={department.id}>
      <CourtNavigation onNavigate={onNavigate} />
      <div className="department-scroll-layout">
        <header className="department-detail-heading"><p className="eyebrow">{department.name} · LEADERSHIP BODY 27.28</p><h1>Choose an office</h1></header>
        <ScrollCanvas className="department-scroll" layout="full" hideArtwork isExiting={scrollExiting}>
          <div className={`office-choice-grid office-choice-grid--${offices.length}${selectedOfficeId ? ' office-choice-grid--departing' : ''}`}>
            {offices.map((office) => <button className="office-choice" type="button" key={office.id} aria-label={`${office.label}, led by ${office.leader}`} onClick={() => {
              setSelectedOfficeId(office.id)
              window.setTimeout(() => navigate(`/department/${department.id}/office/${office.id}`), 280)
            }}>
              <img src={office.flag} alt="" aria-hidden="true" decoding="async" fetchPriority="high" /><span className="office-choice-motto">{office.motto}</span><strong>{office.label}</strong><span className="office-choice-leader"><small>LCVP</small>{office.leader}</span>
            </button>)}
          </div>
        </ScrollCanvas>
      </div>
    </main>
  )
  const leaderName = leaderByDepartment[department.id] ?? 'LCVP'

  return (
    <main className="department-detail" data-department-id={department.id}>
      <CourtNavigation onNavigate={onNavigate} />
      <div className="department-scroll-layout">
        <header className="department-detail-heading">
          <p className="eyebrow">{department.name} · LEADERSHIP BODY 27.28</p>
          <h1>{department.subtitle}</h1>
        </header>
        <ScrollCanvas className="department-scroll" isExiting={scrollExiting} lcvpName={leaderName} teamStructureImage={teamStructureImages[department.id]}>
          <section className="scroll-role-list" aria-label={`${department.name} positions`}>
            {departmentPositions.map((position) => (
              <article className="scroll-position-row" key={position.positionId}>
                <h2>{position.name}{position.listingSuffix && <span className="scroll-position-count">{position.listingSuffix}</span>}</h2>
                <button className="scroll-position-apply" type="button" data-position-id={position.positionId} onClick={() => onApply(position)}>
                  Apply <span aria-hidden="true">›</span>
                </button>
              </article>
            ))}
          </section>
        </ScrollCanvas>
      </div>
    </main>
  )
}

function OfficePage({ department, office, onApply, scrollExiting, onNavigate }: { department: Department; office: Office; onApply: (position: Position) => void; scrollExiting: boolean; onNavigate: (destination: CourtNavDestination) => void }) {
  const positions = getDepartmentPositions(department.id).filter((position) => office.positionNames.includes(position.sourceName))
  return <main className="department-detail screen-enter" data-department-id={department.id}>
    <CourtNavigation onNavigate={onNavigate} />
    <div className="department-scroll-layout">
      <header className="department-detail-heading"><p className="eyebrow">{office.role} · LEADERSHIP BODY 27.28</p><h1>{office.label} roles</h1></header>
      <ScrollCanvas className="department-scroll" isExiting={scrollExiting} lcvpName={office.leader} teamStructureImage={teamStructureImages[`${department.id}:${office.id}`]}>
        <section className="scroll-role-list" aria-label={`${office.label} positions`}>
          {positions.map((position) => <article className="scroll-position-row" key={position.positionId}><h2>{position.name}{position.listingSuffix && <span className="scroll-position-count">{position.listingSuffix}</span>}</h2><button className="scroll-position-apply" type="button" onClick={() => onApply(position)}>Apply <span aria-hidden="true">›</span></button></article>)}
        </section>
      </ScrollCanvas>
    </div>
  </main>
}

function FunctionPage({ department, position, scrollExiting, onNavigate, onApply }: {
  department: Department
  position: Position
  scrollExiting: boolean
  onNavigate: (destination: CourtNavDestination) => void
  onApply: () => void
}) {
  return (
    <main
      className="function-page"
      aria-label={`${position.name} function application page`}
      data-department-id={position.departmentId}
      data-position-id={position.positionId}
      data-position-name={position.name}
    >
      <CourtNavigation onNavigate={onNavigate} />
      <div className="function-scroll-layout">
        <header className="function-position-title">
          <p className="eyebrow">{department.name} · LEADERSHIP BODY 27.28</p>
          <h1>{position.name}</h1>
        </header>
        <ScrollCanvas className="function-scroll" layout="full" label={`${position.name} role details`} isExiting={scrollExiting}>
          <section className="function-role-content" aria-label={`Responsibilities and job description for ${position.name}`}>
            <h2>Your responsibilities as {position.name}</h2>
            <div className="function-jd-placeholder" aria-label="Job description">
              {position.jobDescription ? <ul>{position.jobDescription.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul> : <>
                <p>Job description placeholder</p>
                <span />
                <span />
                <span />
              </>}
            </div>
            <button className="function-apply-button" type="button" onClick={onApply}>Apply</button>
          </section>
        </ScrollCanvas>
      </div>
    </main>
  )
}

function NotFound({ onNavigate }: { onNavigate: (destination: CourtNavDestination) => void }) {
  return (
    <main className="selection screen-enter">
      <CourtNavigation onNavigate={onNavigate} />
      <p className="route-error">This page could not be found.</p>
    </main>
  )
}

export default function App() {
  const { route, scrollExiting } = useHashRoute()
  const department = route.page === 'department' || route.page === 'office' || route.page === 'function'
    ? departments.find((item) => item.id === route.departmentId)
    : undefined
  const position = route.page === 'function' && department
    ? getPosition(route.departmentId, route.positionId)
    : undefined

  const onNavigateFlag = (destination: CourtNavDestination) => {
    if (destination === 'home') {
      navigate('/')
    } else if (destination === 'roles') {
      navigate('/departments')
    } else if (destination === 'meet-lb') {
      navigate('/meet-lb')
    }
  }

  useEffect(() => {
    document.title = position
      ? `${position.name} | AIESEC in Kandy 27.28`
      : department
        ? `${department.name} | AIESEC in Kandy 27.28`
        : 'AIESEC in Kandy | Leadership Body 27.28'
  }, [department, position])

  if (route.page === 'landing') return <LandingPage onApply={() => navigate('/departments')} onNavigate={onNavigateFlag} />
  if (route.page === 'meet-lb') return <MeetLBPage onNavigate={onNavigateFlag} />
  if (route.page === 'departments') {
    return <DepartmentSelection onSelectDepartment={(item) => navigate(`/department/${item.id}`)} onNavigate={onNavigateFlag} />
  }
  if (route.page === 'department' && department) {
    return <DepartmentPage
      department={department}
      onApply={(item) => navigate(`/function/${item.departmentId}/${item.positionId}`)}
      scrollExiting={scrollExiting}
      onNavigate={onNavigateFlag}
    />
  }
  if (route.page === 'office' && department) {
    const office = officeData[route.departmentId]?.find((item) => item.id === route.officeId)
    if (office) return <OfficePage department={department} office={office} onApply={(item) => navigate(`/function/${item.departmentId}/${item.positionId}`)} scrollExiting={scrollExiting} onNavigate={onNavigateFlag} />
  }
  if (route.page === 'function' && department && position) {
    return <FunctionPage
      department={department}
      position={position}
      scrollExiting={scrollExiting}
      onNavigate={onNavigateFlag}
      onApply={() => {
        const isFrontOffice = frontOffice.some((item) => item.id === position.departmentId)
        const formUrl = isFrontOffice
          ? 'https://docs.google.com/forms/d/e/1FAIpQLSdei5EuhKwusRdCZxB_4rL0rmxisKpT685Ai86HFPjKJzSe2g/viewform?usp=sharing&ouid=103535890334567311194'
          : 'https://docs.google.com/forms/d/e/1FAIpQLSdL20h2mrVqXZqzfL9V5KxbwfsPpjlLw3d5HdEAVcVlHFvkEw/viewform?usp=header'
        window.open(formUrl, '_blank', 'noopener,noreferrer')
        navigate('/')
      }}
    />
  }
  return <NotFound onNavigate={onNavigateFlag} />
}
