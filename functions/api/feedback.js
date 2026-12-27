// Cloudflare Pages Function: /api/feedback
// Matches say.js protocol on https://xingjiaxia.com
// - GET  /api/feedback?ping=1 -> { ok: true } when configured
// - POST /api/feedback        -> validates, rate-limits (5/hr/IP), files a private GitHub Issue in liusizhe5470/xingjiaxia-feedback

const ALLOWED_KINDS = new Set([
  "声音",
  "太难或太简单",
  "画面",
  "卡住、打不开",
  "想要新内容",
  "其他",
]);

const ISLES = ["汉字岛", "英语岛", "数字岛"];
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SEC = 3600;
const DEFAULT_REPO = "liusizhe5470/xingjiaxia-feedback";

// In-isolate backup counter for burst protection alongside Cloudflare Cache API
const memRate = new Map();

function jsonResp(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

function corsHeaders(request) {
  const origin = request.headers.get("origin") || "";
  if (
    origin === "https://xingjiaxia.com" ||
    origin === "https://www.xingjiaxia.com" ||
    /^https:\/\/[a-z0-9-]+\.xingjiaxia-git\.pages\.dev$/i.test(origin)
  ) {
    return {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      vary: "Origin",
    };
  }
  return {};
}

function cleanStr(v, maxLen) {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, maxLen);
}

function escapeBlock(s) {
  return s.replace(/```/g, "'''");
}

function formatBjtNow() {
  try {
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date()) + " (BJT)";
  } catch (_) {
    return new Date().toISOString();
  }
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function checkAndIncrementRateLimit(ip, salt) {
  const now = Date.now();
  const hourBucket = Math.floor(now / (RATE_LIMIT_WINDOW_SEC * 1000));
  const rawKey = `${ip || "unknown"}:${hourBucket}:${salt || "xjx"}`;
  const keyHash = (await sha256Hex(rawKey)).slice(0, 32);

  // 1. Check in-isolate memory map
  const memPrev = memRate.get(keyHash) || 0;
  if (memPrev >= RATE_LIMIT_MAX) {
    return false;
  }

  // 2. Check Cloudflare edge cache
  let cacheCount = memPrev;
  const cacheUrl = `https://xingjiaxia.com/__internal_rl_fb/${keyHash}`;
  let cache = null;
  try {
    cache = caches.default;
    const hit = await cache.match(cacheUrl);
    if (hit) {
      const n = parseInt(await hit.text(), 10);
      if (Number.isFinite(n) && n > cacheCount) cacheCount = n;
    }
  } catch (_) {
    cache = null;
  }

  if (cacheCount >= RATE_LIMIT_MAX) {
    memRate.set(keyHash, cacheCount);
    return false;
  }

  const nextCount = cacheCount + 1;
  memRate.set(keyHash, nextCount);
  // Keep memory map bounded
  if (memRate.size > 500) {
    const firstKey = memRate.keys().next().value;
    if (firstKey) memRate.delete(firstKey);
  }
  if (cache) {
    try {
      await cache.put(
        cacheUrl,
        new Response(String(nextCount), {
          headers: { "cache-control": `max-age=${RATE_LIMIT_WINDOW_SEC}` },
        })
      );
    } catch (_) {
      // Best-effort cache write
    }
  }
  return true;
}

function buildInfoLines(info) {
  if (!info || typeof info !== "object") return [];
  const lines = [];
  const ver = cleanStr(String(info.v ?? ""), 24);
  const fromRaw = cleanStr(String(info.from ?? ""), 16);
  const fromCn = fromRaw === "apk" ? "安卓安装包（扫码）" : fromRaw === "web" ? "网页版" : fromRaw || "未知";
  if (ver || fromCn) lines.push(`- **版本与来源**：${ver || "未知"} · ${fromCn}`);

  const dev = cleanStr(String(info.dev ?? ""), 100);
  if (dev) lines.push(`- **设备**：\`${dev.replace(/`/g, "")}\``);

  const scr = cleanStr(String(info.scr ?? ""), 48);
  if (scr) lines.push(`- **屏幕**：\`${scr.replace(/`/g, "")}\``);

  if (Array.isArray(info.l) && info.l.length >= 3) {
    const nums = info.l.slice(0, 3).map((x) => Math.max(0, Math.min(999, Number(x) | 0)));
    let prog = ISLES.map((name, i) => `${name} ${nums[i]} 关`).join("，");
    if (Array.isArray(info.at) && info.at.length >= 2) {
      const idx = Number(info.at[0]) | 0;
      const lvl = Math.max(0, Math.min(999, Number(info.at[1]) | 0));
      if (idx >= 0 && idx < ISLES.length && lvl > 0) {
        prog += `（最近在玩：**${ISLES[idx]}第 ${lvl} 关**）`;
      }
    }
    lines.push(`- **闯关进度**：${prog}`);
  }

  if (Array.isArray(info.err) && info.err.length > 0) {
    const errs = info.err
      .slice(-5)
      .map((e) => cleanStr(String(e ?? ""), 160))
      .filter(Boolean);
    if (errs.length) {
      lines.push(`- **最近报错**：\n\`\`\`text\n${escapeBlock(errs.join("\n"))}\n\`\`\``);
    }
  } else if (Array.isArray(info.l)) {
    lines.push(`- **最近报错**：无`);
  }

  return lines;
}

export async function onRequestOptions(context) {
  return new Response(null, { status: 204, headers: corsHeaders(context.request) });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const cors = corsHeaders(request);
  const url = new URL(request.url);
  if (url.searchParams.get("ping") === "1") {
    if (!env || !env.GH_TOKEN) {
      return jsonResp({ ok: false, why: "unconfigured" }, 503, cors);
    }
    return jsonResp({ ok: true }, 200, cors);
  }
  return jsonResp({ ok: false, why: "method" }, 405, cors);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const cors = corsHeaders(request);

  if (!env || !env.GH_TOKEN) {
    return jsonResp({ ok: false, why: "unconfigured" }, 503, cors);
  }

  const contentLen = parseInt(request.headers.get("content-length") || "0", 10);
  if (contentLen > 16384) {
    return jsonResp({ ok: false, why: "too_large" }, 413, cors);
  }

  let data;
  try {
    data = await request.json();
  } catch (_) {
    return jsonResp({ ok: false, why: "bad_json" }, 400, cors);
  }

  if (!data || typeof data !== "object") {
    return jsonResp({ ok: false, why: "bad_body" }, 400, cors);
  }

  const rawKind = cleanStr(data.kind, 24);
  const kind = ALLOWED_KINDS.has(rawKind) ? rawKind : "其他";
  const text = cleanStr(data.text, 500);
  const contact = cleanStr(data.contact, 60);

  if (text.length < 2) {
    return jsonResp({ ok: false, why: "short" }, 400, cors);
  }

  // Rate limit per IP (5 per hour) -> say.js shows "刚才已经发了好几条，请过一个小时再发。"
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  const allowed = await checkAndIncrementRateLimit(ip, env.RL_SALT || "xjx-v1");
  if (!allowed) {
    return jsonResp({ ok: false, why: "many" }, 429, cors);
  }

  const info = data.info && typeof data.info === "object" ? data.info : {};
  const fromLabel = info.from === "apk" ? "安装包" : "网页版";
  const oneLine = text.replace(/\s+/g, " ").slice(0, 42);
  const title = `[${kind}] ${oneLine}${text.length > 42 ? "…" : ""}`;

  const cf = request.cf || {};
  const region = [cf.country, cf.region, cf.city].filter(Boolean).join(" / ");
  const infoLines = buildInfoLines(info);

  const bodyParts = [
    `### 家长反馈内容`,
    ``,
    `> ${text.replace(/\n/g, "\n> ")}`,
    ``,
    `### 基本信息`,
    `- **分类**：${kind}`,
    `- **提交时间**：${formatBjtNow()}`,
    `- **联系方式**：${contact ? `\`${contact.replace(/`/g, "")}\`` : "（未填写）"}`,
    ...(region ? [`- **大致地区**：${cleanStr(region, 80)}`] : []),
    ...infoLines,
  ];

  const repo = cleanStr(env.FEEDBACK_REPO || DEFAULT_REPO, 100) || DEFAULT_REPO;

  try {
    const ghRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.GH_TOKEN}`,
        accept: "application/vnd.github+json",
        "content-type": "application/json",
        "user-agent": "xingjiaxia-feedback-worker/1.0",
        "x-github-api-version": "2022-11-28",
      },
      body: JSON.stringify({
        title,
        body: bodyParts.join("\n"),
        labels: [kind, fromLabel],
      }),
    });

    if (!ghRes.ok) {
      return jsonResp({ ok: false, why: "upstream" }, 502, cors);
    }
    return jsonResp({ ok: true }, 200, cors);
  } catch (_) {
    return jsonResp({ ok: false, why: "network" }, 502, cors);
  }
}
