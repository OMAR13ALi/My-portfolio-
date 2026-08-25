export type Domain = "software" | "network" | "ai" | "infrastructure";

export type GraphDomain = Exclude<Domain, "infrastructure">;

export type HttpsUrl = `https://${string}`;

export type EmailUrl = `mailto:${string}`;

export interface ProjectLink {
  readonly kind: "repository" | "live";
  readonly label: string;
  readonly href: HttpsUrl;
}

export interface ProfileWebLink {
  readonly kind: "github" | "linkedin";
  readonly label: string;
  readonly href: HttpsUrl;
}

export interface EmailLink {
  readonly kind: "email";
  readonly label: string;
  readonly href: EmailUrl;
}

export type ExternalLink = ProjectLink | ProfileWebLink | EmailLink;

export interface HeroCopy {
  readonly name: string;
  readonly positioning: string;
  readonly valueStatement: string;
}

export interface ProfileContact {
  readonly email: EmailLink;
  readonly github: ProfileWebLink;
  readonly linkedin: ProfileWebLink;
}

export interface Profile {
  readonly name: string;
  readonly location: string;
  readonly headline: string;
  readonly summary: string;
  readonly hero: HeroCopy;
  readonly contact: ProfileContact;
}

export interface ContentPeriod {
  readonly start: string;
  readonly end?: string;
  readonly display: string;
}

export interface ContentTodo {
  readonly status: "todo";
  readonly field: string;
  readonly publicFallback: "omit";
  readonly reason: string;
}

export interface ProjectArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly domain: Domain;
}

export interface ProjectArchitectureEdge {
  readonly from: string;
  readonly to: string;
  readonly label?: string;
}

export interface ProjectArchitecture {
  readonly label: string;
  readonly summary: string;
  readonly conceptual: boolean;
  readonly nodes: readonly ProjectArchitectureNode[];
  readonly edges: readonly ProjectArchitectureEdge[];
}

export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly organization?: string;
  readonly context?: string;
  readonly period?: ContentPeriod;
  readonly summary: string;
  readonly outcome?: string;
  readonly domains: readonly Domain[];
  readonly technologies: readonly string[];
  readonly highlights: readonly string[];
  readonly architecture: ProjectArchitecture;
  readonly links: readonly ProjectLink[];
  readonly internalTodos: readonly ContentTodo[];
  readonly featured: boolean;
}

export interface Experience {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly location: string;
  readonly period: ContentPeriod;
  readonly highlights: readonly string[];
  readonly relatedProjectIds?: readonly Project["id"][];
  readonly internalTodos?: readonly ContentTodo[];
}

export interface Education {
  readonly id: string;
  readonly institution: string;
  readonly credential: string;
  readonly location: string;
  readonly period: ContentPeriod;
}

export interface Certification {
  readonly id: string;
  readonly name: string;
  readonly issuer?: string;
  readonly credentialUrl?: HttpsUrl;
  readonly internalTodos?: readonly ContentTodo[];
}

export interface Involvement {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly location: string;
  readonly period: ContentPeriod;
  readonly highlights: readonly string[];
}

export interface Language {
  readonly id: string;
  readonly name: string;
  readonly proficiency?: string;
  readonly internalTodos?: readonly ContentTodo[];
}

export type SkillGroupId =
  | "software"
  | "networking-infrastructure"
  | "ai-systems"
  | "data-tools";

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly label: string;
  readonly skills: readonly string[];
  readonly relatedProjectIds: readonly Project["id"][];
}

export type TerminalCommandName =
  | "help"
  | "whoami"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "network"
  | "ai"
  | "contact"
  | "clear";

export type TerminalContentKey = Exclude<TerminalCommandName, "clear">;

interface TerminalCommandBase {
  readonly name: TerminalCommandName;
  readonly description: string;
  readonly usage: string;
  readonly aliases: readonly string[];
}

export interface TerminalRenderCommand extends TerminalCommandBase {
  readonly name: TerminalContentKey;
  readonly action: "render";
  readonly contentKey: TerminalContentKey;
}

export interface TerminalClearCommand extends TerminalCommandBase {
  readonly name: "clear";
  readonly action: "clear";
}

export type TerminalCommand = TerminalRenderCommand | TerminalClearCommand;

export interface TerminalProjectSummary {
  readonly id: Project["id"];
  readonly title: string;
  readonly summary: string;
  readonly domains: readonly Domain[];
}

export interface TerminalExperienceSummary {
  readonly id: Experience["id"];
  readonly organization: string;
  readonly role: string;
  readonly period: ContentPeriod;
}

export interface TerminalCertificationSummary {
  readonly id: Certification["id"];
  readonly name: string;
}

export interface TerminalDomainSummary {
  readonly skills: readonly string[];
  readonly projects: readonly TerminalProjectSummary[];
}

export interface TerminalContentRegistry {
  readonly help: readonly TerminalCommand[];
  readonly whoami: {
    readonly name: string;
    readonly positioning: string;
  };
  readonly skills: readonly SkillGroup[];
  readonly projects: readonly TerminalProjectSummary[];
  readonly experience: readonly TerminalExperienceSummary[];
  readonly certifications: readonly TerminalCertificationSummary[];
  readonly network: TerminalDomainSummary;
  readonly ai: TerminalDomainSummary;
  readonly contact: ProfileContact;
}

export interface GraphRootNode {
  readonly id: string;
  readonly kind: "root";
  readonly label: string;
}

export interface GraphDomainNode {
  readonly id: string;
  readonly kind: "domain";
  readonly label: string;
  readonly domain: GraphDomain;
}

export interface GraphProjectNode {
  readonly id: string;
  readonly kind: "project";
  readonly label: string;
  readonly projectId: Project["id"];
}

export type GraphNode = GraphRootNode | GraphDomainNode | GraphProjectNode;

export interface GraphEdge {
  readonly id: string;
  readonly from: GraphNode["id"];
  readonly to: GraphNode["id"];
  readonly domain?: GraphDomain;
}

export interface SystemGraph {
  readonly nodes: readonly GraphNode[];
  readonly edges: readonly GraphEdge[];
  readonly summary: string;
}

export interface RagPipelineStage {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface AiSystemStory {
  readonly label: string;
  readonly context: string;
  readonly summary: string;
  readonly conceptual: true;
  readonly stages: readonly RagPipelineStage[];
}
