import type { NextRequest } from "next/server";
import { requireStudioUser } from "@/lib/auth/server";
import {
  errorResponse,
  getStripe,
  toStudioOrder,
} from "@/lib/stripe/server";

export async function GET(request: NextRequest) {
  try {
    await requireStudioUser(request);

    const stripe = getStripe();
    const sessions = await stripe.checkout.sessions.list({
      limit: 100,
      expand: ["data.line_items", "data.payment_intent.latest_charge"],
    });

    const orders = sessions.data
      .filter((session) => session.status === "complete" && session.payment_status === "paid")
      .map(toStudioOrder);

    return Response.json({ orders });
  } catch (error) {
    return errorResponse(error);
  }
}
