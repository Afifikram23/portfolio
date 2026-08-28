// ============================================================
// DATA SEMUA PROJEK ROADMAP
// Fail: app/projects/projects.ts
//
// Nak tambah projek baharu? Tambah satu objek dalam senarai
// di bawah. Halaman projeknya akan wujud sendiri di
// /projects/<slug>. Tak perlu buat fail baharu.
// ============================================================

export type Status = "DONE" | "IN PROGRESS" | "PLANNED";

export type Project = {
  slug: string; // alamat halaman: /projects/<slug>
  phase: string; // contoh: "PROJECT #1"
  title: string;
  status: Status;
  summary: string;
  goals: string[];
  stack: string[];
  repo: string; // pautan GitHub. Biarkan "" kalau repo belum wujud.
};

export const projects: Project[] = [
  {
    slug: "linux-server-lab",
    phase: "PROJECT #1",
    title: "LINUX SERVER LAB",
    status: "IN PROGRESS",
    summary:
      "A hands-on Linux lab. Build servers from scratch, manage users and services, and get properly comfortable working in the terminal.",
    goals: [
      "Install and configure a Linux server in a virtual machine",
      "Manage users, groups and file permissions correctly",
      "Set up SSH key authentication and basic firewall rules",
      "Serve a website with Nginx and manage it through systemd",
      "Write shell scripts to automate the repetitive parts",
    ],
    stack: ["Ubuntu Server", "Bash", "SSH", "Nginx", "systemd"],
    repo: "",
  },
  {
    slug: "docker",
    phase: "PROJECT #2",
    title: "DOCKER CONTAINERS",
    status: "PLANNED",
    summary:
      "Package applications into containers so they behave exactly the same on my laptop and on a production server.",
    goals: [
      "Write Dockerfiles for a real application",
      "Run multi-container setups with Docker Compose",
      "Understand images, layers, volumes and networking",
      "Build small images and push them to a registry",
    ],
    stack: ["Docker", "Docker Compose", "Docker Hub", "Linux"],
    repo: "",
  },
  {
    slug: "ci-cd",
    phase: "PROJECT #3",
    title: "CI/CD PIPELINE",
    status: "PLANNED",
    summary:
      "Automate the boring part. Every push should build, test and deploy itself without me touching anything.",
    goals: [
      "Build a pipeline with GitHub Actions",
      "Run automated tests on every pull request",
      "Build and publish a Docker image from the pipeline",
      "Deploy automatically to a server when a branch is merged",
    ],
    stack: ["GitHub Actions", "Docker", "Bash", "Git"],
    repo: "",
  },
  {
    slug: "aws-terraform",
    phase: "PROJECT #4",
    title: "AWS + TERRAFORM",
    status: "PLANNED",
    summary:
      "Move into the cloud and stop clicking around in a console. Infrastructure written as code and tracked in Git.",
    goals: [
      "Learn the core AWS services: EC2, S3, VPC and IAM",
      "Define infrastructure with Terraform instead of by hand",
      "Handle remote state, variables and reusable modules",
      "Destroy everything and rebuild it from code alone",
    ],
    stack: ["AWS", "Terraform", "EC2", "S3", "IAM"],
    repo: "",
  },
  {
    slug: "cloud-devops-platform",
    phase: "PROJECT #5",
    title: "FINAL CLOUD / DEVOPS PLATFORM",
    status: "PLANNED",
    summary:
      "The capstone. Everything from the earlier projects combined into one platform that provisions, deploys and monitors itself.",
    goals: [
      "Run a containerised application on cloud infrastructure",
      "Provision the entire environment with Terraform",
      "Ship every change through a full CI/CD pipeline",
      "Add monitoring, logging and alerting",
      "Document the architecture clearly enough for anyone to follow",
    ],
    stack: [
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Prometheus",
    ],
    repo: "",
  },
];