import { jsonError } from "@/lib/agents/http"
import {
  archiveCloudAgent,
  deleteCloudAgent,
  requireSession,
  unarchiveCloudAgent,
} from "@/lib/agents/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type AgentActionRequest = {
  action?: "archive" | "unarchive"
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    const session = await requireSession(request)
    const { agentId } = await params
    const body = (await request.json()) as AgentActionRequest

    if (body.action === "archive") {
      await archiveCloudAgent(session.apiKey, agentId)
      return Response.json({ ok: true })
    }

    if (body.action === "unarchive") {
      await unarchiveCloudAgent(session.apiKey, agentId)
      return Response.json({ ok: true })
    }

    return Response.json(
      { error: "Action must be archive or unarchive." },
      { status: 400 }
    )
  } catch (error) {
    return jsonError(error, "Failed to update cloud agent.")
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    const session = await requireSession(request)
    const { agentId } = await params
    await deleteCloudAgent(session.apiKey, agentId)
    return Response.json({ ok: true })
  } catch (error) {
    return jsonError(error, "Failed to delete cloud agent.")
  }
}
