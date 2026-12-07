import { NextResponse } from "next/server";
import { createCallbackRequest, getStorageMode } from "@/lib/db";
import { createCallbackSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createCallbackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your name, phone number, and question.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const callback = await createCallbackRequest({
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      question: parsed.data.question,
    });

    return NextResponse.json(
      {
        ok: true,
        storage: getStorageMode(),
        callback,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save callback request:", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your callback request." },
      { status: 500 }
    );
  }
}
