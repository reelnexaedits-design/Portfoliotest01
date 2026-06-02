import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { PRICING_PLANS } from "@/lib/data";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", { apiVersion: "2024-06-20" });

export async function POST(req: NextRequest) {
  try {
    const { planId, yearly, userId, email } = await req.json();

    const plan = PRICING_PLANS.find((p) => p.id === planId);
    if (!plan) return NextResponse.json({ error: "Plan not found" }, { status: 404 });

    const priceId = yearly ? plan.stripePriceIdYearly : plan.stripePriceIdMonthly;

    if (!priceId) {
      // If no Stripe price ID configured, redirect to contact
      return NextResponse.json({ url: "/contact" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/subscription?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/pricing?canceled=true`,
      metadata: { userId, planId },
      customer_email: email,
      subscription_data: {
        metadata: { userId, planId },
      },
      allow_promotion_codes: true,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
