/* Título y descripción de cada página en los dos idiomas (para <title>, buscadores y vista previa al compartir).
   Las versiones en inglés son las de la web anterior; las de español, su traducción. */
export const META = {
  inicio: {
    es: { titulo: "Juanma Escudier — Cloud & DevSecOps Junior",
          descripcion: "Juanma Escudier, Cloud & DevSecOps Junior. Construyo infraestructura cloud-native y automatizada con AWS, Linux, Terraform, Docker y CI/CD. Certificado en AWS Cloud Practitioner y Azure Fundamentals (AZ-900)." },
    en: { titulo: "Juanma Escudier — Cloud & DevSecOps Junior",
          descripcion: "Juanma Escudier — Cloud & DevSecOps Junior. Building cloud-native, automated infrastructure with AWS, Linux, Terraform, Docker and CI/CD. AWS Certified Cloud Practitioner & Azure Fundamentals (AZ-900)." },
  },
  competencias: {
    es: { titulo: "Competencias y Learning Lab — Juanma Escudier",
          descripcion: "Matriz de competencias técnicas y laboratorio práctico: AWS, Docker, Terraform, Linux, CI/CD, Bash y Python. Juanma Escudier, Cloud & DevSecOps Junior." },
    en: { titulo: "Skills & Learning Lab — Juanma Escudier",
          descripcion: "Technical skills matrix and hands-on learning lab — AWS, Docker, Terraform, Linux, CI/CD, Bash and Python by Juanma Escudier, Cloud & DevSecOps Junior." },
  },
  proyectos: {
    es: { titulo: "Proyectos — Juanma Escudier",
          descripcion: "Proyectos de Cloud y DevOps de Juanma Escudier, entre ellos Jazz en la Jungla, una plataforma web serverless en AWS con S3, CloudFront, API Gateway, Lambda, DynamoDB, Terraform y GitHub Actions." },
    en: { titulo: "Projects — Juanma Escudier",
          descripcion: "Cloud & DevOps projects by Juanma Escudier — including Jazz en la Jungla, a serverless web platform on AWS built with S3, CloudFront, API Gateway, Lambda, DynamoDB, Terraform and GitHub Actions." },
  },
  contacto: {
    es: { titulo: "Contacto — Juanma Escudier",
          descripcion: "Contacta con Juanma Escudier, Cloud & DevSecOps Junior: correo, LinkedIn y GitHub. Disponible para teletrabajo y reubicación." },
    en: { titulo: "Contact — Juanma Escudier",
          descripcion: "Get in touch with Juanma Escudier, Cloud & DevSecOps Junior — email, LinkedIn and GitHub. Open to remote and relocation." },
  },
  "jazz-en-la-jungla": {
    es: { titulo: "Jazz en la Jungla — Serverless en AWS · Juanma Escudier",
          descripcion: "Caso de estudio: Jazz en la Jungla, una plataforma web serverless en AWS con S3, CloudFront, API Gateway, Lambda y DynamoDB, aprovisionada con Terraform y desplegada con GitHub Actions." },
    en: { titulo: "Jazz en la Jungla — Serverless on AWS · Juanma Escudier",
          descripcion: "Case study: Jazz en la Jungla — a serverless web platform on AWS using S3, CloudFront, API Gateway, Lambda and DynamoDB, provisioned with Terraform and deployed via GitHub Actions." },
  },
  "linux-aws-home-lab": {
    es: { titulo: "Linux + AWS Home Lab · Juanma Escudier",
          descripcion: "Caso de estudio: infraestructura híbrida segura y autoalojada en 4 VMs Ubuntu, con bastión, segmentación de red, Nginx + PostgreSQL, automatización con Bash, monitorización con Prometheus + Grafana, integración con AWS (IAM, S3), exposición con Cloudflare Tunnel y CI/CD con GitHub Actions." },
    en: { titulo: "Linux + AWS Home Lab · Juanma Escudier",
          descripcion: "Case study: a self-hosted, secure hybrid infrastructure on 4 Ubuntu VMs — bastion, network segmentation, Nginx + PostgreSQL, Bash automation, Prometheus + Grafana monitoring, AWS (IAM, S3) integration, Cloudflare Tunnel exposure and GitHub Actions CI/CD." },
  },
  "docker-lab": {
    es: { titulo: "Docker Lab · Juanma Escudier",
          descripcion: "Caso de estudio (en curso): laboratorio de contenedores con una plataforma de 6 servicios en Docker Compose (API Flask, worker, PostgreSQL, Redis) en 4 redes segmentadas, imágenes no-root, CI/CD que escanea con Trivy y publica en GHCR, y observabilidad completa (Prometheus, Grafana, Fluent Bit, Elasticsearch, Kibana)." },
    en: { titulo: "Docker Lab · Juanma Escudier",
          descripcion: "Case study (in progress): a containers lab — a 6-service Docker Compose platform (Flask API, worker, PostgreSQL, Redis) on 4 segmented networks, with hardened non-root images, CI/CD that scans with Trivy and publishes to GHCR, and full observability (Prometheus, Grafana, Fluent Bit, Elasticsearch, Kibana)." },
  },
};
