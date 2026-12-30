import { ArrowUpRight } from 'lucide-react'
import { SectionNav } from './section-nav'

const email = 'zechuanlu7@gmail.com'
const githubUrl = 'https://github.com/Kaiden118'
const linkedinUrl = 'https://www.linkedin.com/in/zechuan-lu-6923a1371'
const runsleuthRepository = 'https://github.com/Kaiden118/RunSleuth-Evidence-Grounded-ML-Training-Failure-Diagnosis-and-Repair-Verification'
const cmcdRepository = 'https://github.com/Kaiden118/Cross-Modality-Conditional-Diffusion-Model'
const motionCaptureRepository = 'https://github.com/Kaiden118/MotionCaptureSystem'
const berberinePaper = 'https://doi.org/10.1016/j.ijbiomac.2024.133370'

// The GitHub avatar; replace public/avatar.jpg to change it, or set null to show the AL monogram.
const photo: string | null = '/avatar.jpg'

const contacts = [
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'GitHub', value: 'Kaiden118', href: githubUrl },
  { label: 'LinkedIn', value: 'zechuan-lu', href: linkedinUrl },
  { label: 'Resume', value: 'PDF, one page', href: '/resume.pdf' },
  { label: 'Based in', value: 'Los Angeles, CA' },
]

const sections = [
  { id: 'work', label: 'Selected work' },
  { id: 'publications', label: 'Publications' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
]

type Link = { label: string; href: string }

type Project = {
  id: string
  title: string
  subtitle: string
  href: string
  period: string
  context?: string
  summary: string
  facts?: string[]
  // Context for the facts, shown under them.
  factsNote?: string
  // A 3:2 thumbnail shown beside the project, linking to the full figure.
  image: { thumbnail: string; full: string; alt: string }
  tags: string[]
  links: Link[]
}

const projects: Project[] = [
  {
    id: 'runsleuth',
    title: 'RunSleuth',
    subtitle: 'Auditing what LLM agents claim about the models they build',
    href: runsleuthRepository,
    period: 'Sep 2026 – present',
    summary:
      'An LLM agent that builds a medical image classifier also says how well it will work at a hospital it never saw. RunSleuth tests those claims: one hospital or image source is sealed before any agent runs, seven LLM agents write 196 training programs, an AI auditor judges their claims, and the sealed data are opened last.',
    facts: [
      '87 / 179 claims lacked supporting evidence',
      'AI auditor passed 47 of those 87',
      '34 / 196 programs materially overstated accuracy',
    ],
    factsNote:
      'Pathology and dermoscopy data; one auditor, Claude Sonnet 5.6. Support was judged by two LLM readers. An earlier study verified 180 agent repairs of training code: 0 of 16 wrong ones accepted, 0 of 164 correct ones rejected, 44 sent to human review (preliminary).',
    image: {
      thumbnail: '/work/runsleuth-thumb.svg',
      full: '/work/runsleuth-overview.svg',
      alt: 'An LLM agent claims how well its model will do at an unseen hospital; an AI auditor judges whether the evidence supports the claim, and sealed data show whether it was true.',
    },
    tags: ['Python', 'PyTorch', 'LLM agents', 'Medical imaging'],
    links: [{ label: 'Code', href: runsleuthRepository }],
  },
  {
    id: 'cmcd',
    title: 'CMCD',
    subtitle: 'Conditional diffusion for translating brain MRI between T1 and T2 contrast',
    href: cmcdRepository,
    period: 'Jun 2025 – May 2026',
    context: 'ICONIP 2026',
    summary:
      'A PyTorch diffusion model that translates in both directions. Anatomy-consistent structural guidance keeps the anatomy in place while denoising, cross-attention and classifier-free guidance condition on the source scan, and training combines MSE, L1 and SSIM losses.',
    facts: ['27.47 dB PSNR, T1 → T2 on BraTS 2020', '+1.74 dB over the best of six baselines', '20K+ slices at 256 × 256'],
    image: {
      thumbnail: '/work/cmcd-thumb.jpg',
      full: '/work/cmcd-translation.jpg',
      alt: 'Brain MRI slices: input, ground truth and CMCD output for T1 to T2 (top) and T2 to T1 (bottom).',
    },
    tags: ['PyTorch', 'Diffusion models', 'MRI'],
    links: [{ label: 'Code', href: cmcdRepository }],
  },
  {
    id: 'tracking',
    title: 'Dual-camera object tracking',
    subtitle: 'Real-time 6-DoF object pose from two camera views',
    href: motionCaptureRepository,
    period: 'Oct 2024 – Apr 2025',
    context: 'Motion capture system',
    summary:
      'Extends OnePose++, an offline single-camera pose pipeline, to live tracking from two cameras whose views are fused into one estimate. A Flask and Socket.IO backend with a Vue.js interface stores each object’s reference data, so a registered object can be tracked again without recapturing and preprocessing video.',
    facts: ['6-DoF tracking at 60 FPS', '3 objects across changing scenes'],
    image: {
      thumbnail: '/work/tracking-thumb.jpg',
      full: '/work/mocap-dual-camera.jpg',
      alt: 'Camera A and camera B views with estimated 3D bounding boxes around two objects on a desk.',
    },
    tags: ['Python', 'Computer vision', 'Flask', 'Vue.js'],
    links: [{ label: 'Code', href: motionCaptureRepository }],
  },
]

const self = 'Lu, Z.'

const publications = [
  {
    year: '2026',
    title: 'CMCD: Conditional Diffusion Model for Medical Image Modality Translation',
    authors: ['Lu, Z.', 'Huang, M.', 'He, X.'],
    venue: 'International Conference on Neural Information Processing (ICONIP), 2026. Accepted.',
    links: [{ label: 'Code', href: cmcdRepository }],
  },
  {
    year: '2024',
    title:
      'Interactions of Three Berberine Mid-Chain Fatty Acid Salts with Bovine Serum Albumin (BSA): Spectroscopic Analysis and Molecular Docking',
    authors: ['Fan, S.', 'Lu, Z.', 'Yan, Z.', 'Hu, L.'],
    venue: 'International Journal of Biological Macromolecules, 274, 133370, 2024.',
    links: [{ label: 'DOI', href: berberinePaper }],
  },
]

const education = [
  {
    school: 'University of Southern California',
    period: 'Aug 2026 – present',
    details: ['M.S. in Computer Science, expected May 2028. Los Angeles.'],
  },
  {
    school: 'University of Nottingham Ningbo China',
    period: 'Sep 2022 – Jul 2026',
    details: [
      'B.S. (Hons) in Computer Science with Artificial Intelligence, Second-Class Honours (Division One). Ningbo.',
      'Thesis: Cross-Modality Conditional Diffusion for T1 & T2 MRI Translation.',
    ],
  },
]

const skills = [
  { label: 'Languages', items: ['Python', 'C++', 'JavaScript', 'Java', 'C#', 'SQL'] },
  { label: 'ML & GenAI', items: ['PyTorch', 'OpenCV', 'Hugging Face Transformers', 'Diffusion models', 'LLM agents', 'OpenAI API'] },
  { label: 'Engineering', items: ['Flask', 'FastAPI', 'Vue.js', 'Socket.IO', 'Git', 'Docker', 'Linux'] },
]

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function Authors({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, index) => (
        <span key={name}>
          {index > 0 && (index === names.length - 1 ? ', & ' : ', ')}
          {name === self ? <strong>{name}</strong> : name}
        </span>
      ))}
    </>
  )
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="project card" aria-labelledby={`${project.id}-title`}>
      <a className="thumb" href={project.image.full} target="_blank" rel="noreferrer" aria-label={`Open the ${project.title} figure at full size`}>
        <img src={project.image.thumbnail} width={720} height={480} alt={project.image.alt} loading="lazy" decoding="async" />
      </a>

      <header className="project-head">
        <h3 id={`${project.id}-title`} className="project-title">
          <a className="card-link" href={project.href} target="_blank" rel="noreferrer">{project.title}</a>
        </h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="meta">
          {project.period}
          {project.context && ` · ${project.context}`}
        </p>
      </header>

      <div className="project-body">
        <p className="project-summary">{project.summary}</p>

        {project.facts && (
          <ul className="facts" aria-label={`${project.title} results`}>
            {project.facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        )}

        {project.factsNote && <p className="facts-note">{project.factsNote}</p>}

        <footer className="project-foot">
          <ul className="tags" aria-label={`${project.title} technologies`}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="links">
            {project.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </ExternalLink>
            ))}
          </div>
        </footer>
      </div>
    </article>
  )
}

export default function Page() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>

      <aside className="profile" aria-label="Profile">
        <div className="profile-inner">
          <div className="profile-id">
            {photo ? (
              <img className="portrait" src={photo} width={136} height={136} alt="Arthur Lu’s avatar" />
            ) : (
              <div className="monogram" aria-hidden="true">AL</div>
            )}
            <h1 className="name">Arthur Lu</h1>
            <p className="alias">Publishes as Zechuan Lu</p>
            <p className="role">M.S. Computer Science student at the University of Southern California</p>
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to Summer 2027 internships in ML, AI and software engineering</span>
            </p>
          </div>

          <div className="profile-links">
            <dl className="contact">
              {contacts.map((contact) => (
                <div key={contact.label}>
                  <dt>{contact.label}</dt>
                  <dd>
                    {contact.href ? (
                      contact.href.startsWith('mailto:') ? (
                        <a href={contact.href}>{contact.value}</a>
                      ) : (
                        <ExternalLink href={contact.href}>{contact.value}</ExternalLink>
                      )
                    ) : (
                      contact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <SectionNav sections={sections} />
          </div>
        </div>
      </aside>

      <main id="main" className="main-col">
        <section id="about" className="intro" aria-label="About">
          <p>
            I’m Arthur Lu, a first-year M.S. student in Computer Science at USC in Los Angeles. Before USC, I studied
            Computer Science with Artificial Intelligence at the University of Nottingham Ningbo China.
          </p>
          <p>
            I’m interested in machine learning for medical imaging, generative models and LLM agents, and in the
            engineering that makes them dependable. I like working along the whole path from raw data to a working
            system: preparing datasets, training models, and building the tools and tests that show whether a model
            learned what it should. My current work asks a practical question. When a training run finishes, or an AI
            agent says it has fixed a bug, how do we know the result is right?
          </p>
          <p>
            I want to work as a machine learning engineer, AI engineer or software engineer, and I’m looking for a
            Summer 2027 internship in one of these roles.
          </p>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading" className="section-title">Selected work</h2>
          <div className="projects">
            {projects.map((project) => <ProjectEntry key={project.id} project={project} />)}
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-heading">
          <h2 id="publications-heading" className="section-title">Publications</h2>
          <ol className="pubs">
            {publications.map((publication) => (
              <li key={publication.title} className="pub card">
                <span className="pub-year">{publication.year}</span>
                <div>
                  <p className="pub-title">
                    <a className="card-link" href={publication.links[0].href} target="_blank" rel="noreferrer">{publication.title}</a>
                  </p>
                  <p className="pub-authors"><Authors names={publication.authors} /></p>
                  <p className="pub-venue">{publication.venue}</p>
                  <p className="links pub-links">
                    {publication.links.map((link) => (
                      <ExternalLink key={link.href} href={link.href}>
                        {link.label}
                        <ArrowUpRight aria-hidden="true" />
                      </ExternalLink>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading" className="section-title">Education</h2>
          <ul className="edu">
            {education.map((entry) => (
              <li key={entry.school} className="edu-row">
                <span className="edu-school">{entry.school}</span>
                <span className="edu-period">{entry.period}</span>
                {entry.details.map((detail) => <p key={detail} className="edu-detail">{detail}</p>)}
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-title">Skills</h2>
          <dl className="skills">
            {skills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="site-foot">
          <span>Last updated October 2026</span>
          <a href={`mailto:${email}`}>{email}</a>
        </footer>
      </main>
    </div>
  )
}
