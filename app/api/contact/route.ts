import { NextRequest, NextResponse } from "next/server";

interface BrandInquiry {
  type: "brand";
  companyName: string;
  contactName: string;
  email: string;
  budget: string;
  brief: string;
}

interface CreatorInquiry {
  type: "creator";
  fullName: string;
  handle: string;
  platform: string;
  niche: string;
  followers: string;
  email: string;
  why: string;
}

type Inquiry = BrandInquiry | CreatorInquiry;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Inquiry;

    // Validate required fields
    if (!body.type || !["brand", "creator"].includes(body.type)) {
      return NextResponse.json(
        { error: "Invalid inquiry type" },
        { status: 400 }
      );
    }

    const email =
      body.type === "brand" ? body.email : body.email;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 }
      );
    }

    // Log structured inquiry
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`[Affixure Inquiry] ${new Date().toISOString()}`);
    console.log(`Type: ${body.type.toUpperCase()}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(JSON.stringify(body, null, 2));
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    // TODO: Integrate Resend for email notifications
    // await resend.emails.send({
    //   from: "noreply@affixure.in",
    //   to: "hello@affixure.in",
    //   subject: `New ${body.type} inquiry from ${email}`,
    //   html: formatEmailHtml(body),
    // });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Affixure API] Contact route error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
