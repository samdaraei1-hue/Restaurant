import { NextResponse } from "next/server";
import { createPublicServerSupabase } from "@/lib/server/publicSupabase";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      customerName?: string;
      phone?: string;
      orderType?: string;
      paymentMethod?: string;
      deliveryAddress?: string;
      notes?: string;
      items?: Array<{ name: string; price: number; quantity: number }>;
    };

    if (!body.customerName || !body.phone || !body.items?.length) {
      return NextResponse.json({ message: "Missing required order fields." }, { status: 400 });
    }

    const supabase = createPublicServerSupabase();

    const { data: location } = await supabase
      .from("restaurant_locations")
      .select("id")
      .eq("slug", "main-berlin")
      .maybeSingle();

    if (!location?.id) {
      return NextResponse.json({ message: "Default restaurant location was not found." }, { status: 500 });
    }

    const { data: guest, error: guestError } = await supabase
      .from("guests")
      .insert({
        full_name: body.customerName,
        phone: body.phone,
      })
      .select("id")
      .single();

    if (guestError || !guest?.id) {
      return NextResponse.json({ message: guestError?.message ?? "Failed to create guest." }, { status: 500 });
    }

    const subtotal = body.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = body.orderType === "delivery" ? 4.5 : 0;
    const total = subtotal + deliveryFee;
    const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;

    const { data: createdOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        location_id: location.id,
        guest_id: guest.id,
        order_number: orderNumber,
        order_type: body.orderType || "pickup",
        source: "website",
        order_status: "pending",
        payment_status: body.paymentMethod === "online" ? "pending" : "unpaid",
        payment_method: body.paymentMethod || "online",
        subtotal_amount: subtotal,
        delivery_fee: deliveryFee,
        total_amount: total,
        delivery_address: body.deliveryAddress || null,
        customer_note: body.notes || null,
      })
      .select("id")
      .single();

    if (orderError || !createdOrder?.id) {
      return NextResponse.json({ message: orderError?.message ?? "Failed to create order." }, { status: 500 });
    }

    const orderItems = body.items.map((item) => ({
      order_id: createdOrder.id,
      item_name: item.name,
      quantity: item.quantity,
      unit_price: item.price,
      total_price: item.price * item.quantity,
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems);

    if (itemsError) {
      return NextResponse.json({ message: itemsError.message }, { status: 500 });
    }

    return NextResponse.json({ message: `Order created successfully. Number: ${orderNumber}` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected order error.";
    return NextResponse.json({ message }, { status: 500 });
  }
}
