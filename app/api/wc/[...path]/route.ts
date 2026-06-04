import { getCache, setCache } from "@/lib/wcCache";

const BASE_URL =
  process.env.WC_BASE_URL ||
  "http://127.0.0.1/skillluckgo-wp/wp-json/wc/v3";

const CK = process.env.WC_CONSUMER_KEY || "";
const CS = process.env.WC_CONSUMER_SECRET || "";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;

    const url = new URL(req.url);
    const searchParams = url.searchParams;

    const cacheKey = `${path.join("/")}?${searchParams.toString()}`;

    // CHECK CACHE FIRST
    const cached = getCache(cacheKey);
    if (cached) {
      return Response.json(cached);
    }

    const targetUrl = new URL(`${BASE_URL}/${path.join("/")}`);

    searchParams.forEach((v, k) => {
      targetUrl.searchParams.append(k, v);
    });

    if (CK && CS) {
      targetUrl.searchParams.set("consumer_key", CK);
      targetUrl.searchParams.set("consumer_secret", CS);
    }

    const res = await fetch(targetUrl.toString(), {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return Response.json(
        { error: "WooCommerce error", status: res.status, data },
        { status: res.status }
      );
    }

    // SAVE CACHE (FAST NEXT TIME)
    setCache(cacheKey, data, 60);

    return Response.json(data);
  } catch (err) {
    return Response.json(
      { error: "Upstream fetch failed", details: String(err) },
      { status: 502 }
    );
  }
}