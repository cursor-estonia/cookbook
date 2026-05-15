export type PublicUser = {
  name: string
  email?: string
}

export type PublicSession = {
  id: string
  user: PublicUser | null
  hasPersistedKey: boolean
}

export type ModelOption = {
  id: string
  label: string
  description?: string
  parameters: ModelParameterOption[]
  variants: ModelVariantOption[]
  defaultParams: ModelParamOption[]
}

export type ModelParameterOption = {
  id: string
  label: string
  values: ModelParameterValueOption[]
}

export type ModelParameterValueOption = {
  id: string
  label: string
}

export type ModelParamOption = {
  id: string
  value: string
}

export type ModelVariantOption = {
  id: string
  label: string
  description?: string
  params: ModelParamOption[]
  isDefault?: boolean
}

export type RepositoryOption = {
  id: string
  label: string
  url: string
  owner?: string
  name?: string
  defaultBranch?: string
}

export type ArtifactPreview = {
  path: string
  name: string
  size?: number
  contentType?: string
  mediaUrl?: string
  previewKind: "image" | "video" | "file"
}

export type AgentCard = {
  id: string
  title: string
  status: string
  archived?: boolean
  latestRunId?: string
  durationMs?: number
  repository: string
  repositoryUrl?: string
  branch?: string
  createdBy?: string
  createdAt?: string
  updatedAt?: string
  prUrl?: string
  latestMessage?: string
  artifacts: ArtifactPreview[]
}

export type AgentListResponse = {
  agents: AgentCard[]
  nextCursor?: string
}

export type AgentRunSummary = {
  id?: string
  status?: string
  createdAt?: string
  durationMs?: number
  result?: string
  branch?: string
  prUrl?: string
  repoUrl?: string
}

export type CreateAgentInput = {
  name?: string
  prompt: string
  repositoryId: string
  modelId?: string
  modelParams?: ModelParamOption[]
  branch?: string
  autoCreatePR?: boolean
}

export type CreateAgentResponse = {
  agent: AgentCard
}
