import { NextRequest, NextResponse } from "next/server";
import { researchAgent } from "@/lib/agent";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { companyName } = body;

    if (!companyName || typeof companyName !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "Company name is required.",
        },
        { status: 400 }
      );
    }

    console.log(`🔍 Researching company: ${companyName}`);

    const result = await researchAgent.invoke({
      companyName: companyName.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Research API Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}