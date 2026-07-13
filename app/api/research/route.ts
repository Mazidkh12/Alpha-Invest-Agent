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
        { status: 400 },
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
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Research API Error:", error);

    let message = error.message || "An unexpected error occurred.";

    if (
      message.includes("403") ||
      message.includes("You don't have access to this resource")
    ) {
      message =
        "Market data for this company is unavailable under the current data provider subscription. This application currently supports companies available through the configured Finnhub market plan.";
    }

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 },
    );
  }
}
