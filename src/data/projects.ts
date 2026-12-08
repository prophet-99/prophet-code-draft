import AngularIcon from "@/components/icons/Angular.astro"
import AwsIcon from "@/components/icons/Aws.astro"
import BootstrapIcon from "@/components/icons/Bootstrap.astro"
import DockerIcon from "@/components/icons/Docker.astro"
import ExpressIcon from "@/components/icons/Express.astro"
import FastApiIcon from "@/components/icons/FastApi.astro"
import FlaskIcon from "@/components/icons/Flask.astro"
import PostgreSQLIcon from "@/components/icons/PostgreSQL.astro"
import PythonIcon from "@/components/icons/Python.astro"
import RaspberryPiIcon from "@/components/icons/RaspberryPi.astro"
import ReactIcon from "@/components/icons/React.astro"
import SpringIcon from "@/components/icons/Spring.astro"
import TwilioIcon from "@/components/icons/Twilio.astro"
import type { Locale } from "@/i18n/translations"

export type ProjectId = "drowsiness" | "cima" | "jmp" | "event-relay"
export type CaseStudyProjectId = ProjectId

export interface ProjectTechnology {
  name: string
  class: string
  icon: any
}

export type ProjectPreview =
  | { status: "available"; url: string }
  | { status: "comingSoon" }

export interface ProjectRepository {
  label: Record<Locale, string>
  url: string
}

export interface ProjectReference {
  label: Record<Locale, string>
  url: string
}

export interface Project {
  id: ProjectId
  image: string
  tags: ProjectTechnology[]
  preview: ProjectPreview
  repositories: ProjectRepository[]
  references: ProjectReference[]
  caseStudy: {
    slug: CaseStudyProjectId
    isPublished: boolean
    metaDescription: Record<Locale, string>
  }
}

export const TAGS = {
  ANGULAR: {
    name: "Angular",
    class: "bg-[#efd5ff] text-black font-medium",
    icon: AngularIcon,
  },
  REACT: {
    name: "React",
    class: "bg-[#c8e7f0] text-black font-medium",
    icon: ReactIcon,
  },
  FLASK: {
    name: "Flask",
    class: "bg-[#e5e7eb] text-black font-medium",
    icon: FlaskIcon,
  },
  EXPRESS: {
    name: "Express",
    class: "bg-[#b0b5b9] text-black font-medium",
    icon: ExpressIcon,
  },
  POSTGRESQL: {
    name: "PostgreSQL",
    class: "bg-[#dbeafe] text-black font-medium",
    icon: PostgreSQLIcon,
  },
  SPRING: {
    name: "Spring",
    class: "bg-[#d7f2c3] text-black font-medium",
    icon: SpringIcon,
  },
  RASPBERRY_PI: {
    name: "Raspberry PI",
    class: "bg-[#edb1c3] text-black font-medium",
    icon: RaspberryPiIcon,
  },
  PYTHON: {
    name: "Python",
    class: "bg-[#bed0f0] text-black font-medium",
    icon: PythonIcon,
  },
  BOOTSTRAP: {
    name: "Bootstrap",
    class: "bg-[#e2c8ff] text-black font-medium",
    icon: BootstrapIcon,
  },
  TWILIO: {
    name: "Twilio",
    class: "bg-[#ffbcbc] text-black font-medium",
    icon: TwilioIcon,
  },
  LOCALSTACK: {
    name: "LocalStack (AWS)",
    class: "bg-[#ffedd5] text-black font-medium",
    icon: AwsIcon,
  },
  FASTAPI: {
    name: "FastAPI",
    class: "bg-[#ccfbf1] text-black font-medium",
    icon: FastApiIcon,
  },
  SQS: {
    name: "Amazon SQS",
    class: "bg-[#ffedd5] text-black font-medium",
    icon: AwsIcon,
  },
  DOCKER: {
    name: "Docker",
    class: "bg-[#dbeafe] text-black font-medium",
    icon: DockerIcon,
  },
} satisfies Record<string, ProjectTechnology>

export const PROJECTS: Project[] = [
  {
    id: "event-relay",
    image: "/projects/event-relay-project/showcase.webp",
    tags: [TAGS.PYTHON, TAGS.FASTAPI, TAGS.POSTGRESQL, TAGS.SQS, TAGS.LOCALSTACK, TAGS.DOCKER],
    preview: { status: "comingSoon" },
    repositories: [
      {
        label: { en: "Public repository", es: "Repositorio público" },
        url: "https://github.com/prophet-99/event-relay-backend",
      },
    ],
    references: [],
    caseStudy: {
      slug: "event-relay",
      isPublished: true,
      metaDescription: {
        en: "Event Relay is a public learning case study of a transactional outbox, asynchronous SQS publication, and simulated notification delivery.",
        es: "Event Relay es un caso de estudio público sobre transactional outbox, publicación asíncrona en SQS y entrega de notificaciones simulada.",
      },
    },
  },
  {
    id: "drowsiness",
    image: "/projects/drowsiness-project/showcase.webp",
    tags: [TAGS.ANGULAR, TAGS.SPRING, TAGS.RASPBERRY_PI, TAGS.PYTHON],
    preview: { status: "comingSoon" },
    repositories: [
      {
        label: { en: "Embedded core", es: "Núcleo embebido" },
        url: "https://github.com/prophet-99/drowsiness-app-vidds",
      },
      {
        label: { en: "Backend", es: "Backend" },
        url: "https://github.com/prophet-99/drowsiness-app-backend",
      },
      {
        label: { en: "Frontend", es: "Frontend" },
        url: "https://github.com/prophet-99/drowsiness-app-frontend",
      },
    ],
    references: [
      {
        label: {
          en: "Systems Engineering thesis",
          es: "Tesis de Ingeniería de Sistemas",
        },
        url: "https://repositorio.unprg.edu.pe/handle/20.500.12893/12952",
      },
    ],
    caseStudy: {
      slug: "drowsiness",
      isPublished: true,
      metaDescription: {
        en: "Systems Engineering thesis case study of VIDDS, an AI and IoT prototype for driver-drowsiness detection, alerts, and real-time incident tracking.",
        es: "Caso de estudio de tesis de Ingeniería de Sistemas sobre VIDDS, un prototipo de inteligencia artificial e IoT para detectar somnolencia, alertar y rastrear incidentes en tiempo real.",
      },
    },
  },
  {
    id: "cima",
    image: "/projects/cima-classroom-project/showcase.webp",
    tags: [TAGS.ANGULAR, TAGS.REACT, TAGS.FLASK, TAGS.EXPRESS, TAGS.POSTGRESQL],
    preview: {
      status: "available",
      url: "https://plataforma.colegiocima.edu.pe/CampusVirtual",
    },
    repositories: [],
    references: [],
    caseStudy: {
      slug: "cima",
      isPublished: false,
      metaDescription: {
        en: "Case study of the virtual classroom platform developed for CIMA school during the pandemic.",
        es: "Caso de estudio de la plataforma de aula virtual desarrollada para el colegio CIMA durante la pandemia.",
      },
    },
  },
  {
    id: "jmp",
    image: "/projects/jmpaquaculture-project/showcase.webp",
    tags: [TAGS.SPRING, TAGS.TWILIO, TAGS.BOOTSTRAP],
    preview: { status: "comingSoon" },
    repositories: [
      {
        label: { en: "Main repository", es: "Repositorio principal" },
        url: "https://github.com/prophet-99/jmpaquaculture",
      },
    ],
    references: [],
    caseStudy: {
      slug: "jmp",
      isPublished: false,
      metaDescription: {
        en: "Case study of an aquaculture monitoring application built for a client in Brazil.",
        es: "Caso de estudio de una aplicación de monitoreo de acuicultura desarrollada para un cliente en Brasil.",
      },
    },
  },
]

export const CASE_STUDY_PROJECT_IDS: CaseStudyProjectId[] = ["drowsiness", "cima", "jmp", "event-relay"]

export const getProjectById = (id: ProjectId): Project => {
  const project = PROJECTS.find((item) => item.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}

export const getProjectCaseStudyPath = (locale: Locale, slug: CaseStudyProjectId): string =>
  locale === "en" ? `/projects/${slug}/` : `/es/proyectos/${slug}/`
