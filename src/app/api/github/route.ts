import { NextRequest, NextResponse } from "next/server";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const REPO_OWNER = "joaopiresinvest";
const REPO_NAME = "jogarcasinoonline";
const BRANCH = "main";

function isAuthenticated(request: NextRequest): boolean {
  return request.cookies.get("admin_session")?.value === "authenticated";
}

async function getFileSha(path: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}?ref=${BRANCH}`,
      { headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: "application/vnd.github.v3+json" } }
    );
    if (res.ok) {
      const data = await res.json();
      return data.sha;
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  if (!GITHUB_TOKEN) {
    return NextResponse.json({ error: "GITHUB_TOKEN não configurado" }, { status: 500 });
  }

  try {
    const { filePath, content, message } = await request.json();

    const sha = await getFileSha(filePath);

    const body: Record<string, string> = {
      message: message || `Admin: atualizar ${filePath}`,
      content: Buffer.from(content).toString("base64"),
      branch: BRANCH,
    };

    if (sha) {
      body.sha = sha;
    }

    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}`,
      {
        method: "PUT",
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      return NextResponse.json({ error: error.message || "Erro ao guardar no GitHub" }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ success: true, commit: data.commit?.sha?.slice(0, 7) });
  } catch (err) {
    return NextResponse.json({ error: "Erro ao comunicar com o GitHub" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const filePath = searchParams.get("file");

    if (!filePath) {
      return NextResponse.json({ error: "Ficheiro não especificado" }, { status: 400 });
    }

    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}?ref=${BRANCH}`,
      { headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: "application/vnd.github.v3+json" } }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Ficheiro não encontrado" }, { status: 404 });
    }

    const data = await res.json();
    const content = Buffer.from(data.content, "base64").toString("utf-8");
    return NextResponse.json({ content, sha: data.sha });
  } catch {
    return NextResponse.json({ error: "Erro ao ler ficheiro" }, { status: 500 });
  }
}
