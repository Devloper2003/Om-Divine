import { promises as fs } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

export async function POST(request) {
  try {
    const body = await request.json();

    // minimal server-side sanity check
    const required = ["name", "phone", "checkin", "checkout"];
    for (const key of required) {
      if (!body[key] || String(body[key]).trim() === "") {
        return Response.json(
          { ok: false, error: `Missing field: ${key}` },
          { status: 400 }
        );
      }
    }

    const enquiry = {
      name: String(body.name).slice(0, 120),
      phone: String(body.phone).slice(0, 15),
      checkin: String(body.checkin).slice(0, 10),
      checkout: String(body.checkout).slice(0, 10),
      guests: String(body.guests || "").slice(0, 5),
      room: String(body.room || "").slice(0, 60),
      notes: String(body.notes || "").slice(0, 500),
      receivedAt: body.receivedAt || new Date().toISOString(),
    };

    let list = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      list = JSON.parse(raw);
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }

    list.push(enquiry);
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
