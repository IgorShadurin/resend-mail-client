import { writeFile } from "node:fs/promises";
import path from "node:path";
import { jsonError, jsonOk } from "@/lib/resend/route-utils";
import { ResendApiError } from "@/lib/resend/server";

const ENV_PATH = path.join(process.cwd(), ".env");

export async function GET() {
  const apiKey = process.env.RESEND_FULL_ACCESS || process.env.RESEND_API_KEY || "";
  const fromAddress = process.env.RESEND_FROM_EMAIL || "";

  return jsonOk({
    available: Boolean(apiKey.trim()),
    label: "Environment account",
    fromAddress: fromAddress.trim() || null,
  });
}

function quote(value: string) {
  return `"${value.replace(/(["\\$`])/g, "\\$1")}"`;
}

export async function POST(request: Request) {
  try {
    if (process.env.NODE_ENV === "production") {
      throw new ResendApiError("Writing .env is only allowed in development.", 403);
    }

    const body = await request.json().catch(() => null);
    const apiKey = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";
    const fromAddress = typeof body?.fromAddress === "string" ? body.fromAddress.trim() : "";

    if (!apiKey) {
      throw new ResendApiError("An API key is required.", 400);
    }

    const contents = [
      `RESEND_FULL_ACCESS=${quote(apiKey)}`,
      `RESEND_API_KEY=""`,
      `RESEND_FROM_EMAIL=${quote(fromAddress)}`,
      "",
    ].join("\n");

    try {
      // "wx" fails when .env already exists, so an existing file is never overwritten.
      await writeFile(ENV_PATH, contents, { flag: "wx" });
    } catch (error) {
      if ((error as NodeJS.ErrnoException)?.code === "EEXIST") {
        return jsonOk({ written: false, reason: "exists" });
      }
      throw error;
    }

    return jsonOk({ written: true });
  } catch (error) {
    return jsonError(error);
  }
}
