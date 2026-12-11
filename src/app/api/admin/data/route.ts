import { normalizeAdminData } from "@/app/admin/admin-data";
import { hasAdminSession } from "@/lib/admin-auth";
import { getAdminData, saveAdminData } from "@/lib/admin-store";

export const runtime = "nodejs";

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    return Response.json(await getAdminData());
  } catch (error) {
    console.error("Could not load admin data.", error);
    return Response.json({ error: "Could not load admin data." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    const data = normalizeAdminData(await request.json());
    if (!data) {
      return Response.json({ error: "Invalid admin data." }, { status: 400 });
    }
    await saveAdminData(data);
    return Response.json(data);
  } catch (error) {
    console.error("Could not save admin data.", error);
    return Response.json({ error: "Could not save admin data." }, { status: 500 });
  }
}
