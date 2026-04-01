import { NextResponse } from "next/server";
import { createPublicServerSupabase } from "@/lib/server/publicSupabase";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      phone?: string;
      email?: string;
      guestCount?: string | number;
      reservationDate?: string;
      reservationTime?: string;
      occasionType?: string;
      dietaryNotes?: string;
      specialRequest?: string;
    };

    if (!body.fullName || !body.phone || !body.reservationDate || !body.reservationTime) {
      return NextResponse.json({ message: "Missing required reservation fields." }, { status: 400 });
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
        full_name: body.fullName,
        phone: body.phone,
        email: body.email || null,
      })
      .select("id")
      .single();

    if (guestError || !guest?.id) {
      return NextResponse.json({ message: guestError?.message ?? "Failed to create guest." }, { status: 500 });
    }

    const confirmationCode = `RSV-${Date.now().toString().slice(-8)}`;

    const { error: reservationError } = await supabase.from("reservations").insert({
      location_id: location.id,
      guest_id: guest.id,
      status: "pending",
      occasion_type: body.occasionType || null,
      guest_count: Number(body.guestCount || 2),
      reservation_date: body.reservationDate,
      reservation_time: body.reservationTime,
      dietary_notes: body.dietaryNotes || null,
      special_request: body.specialRequest || null,
      confirmation_code: confirmationCode,
    });

    if (reservationError) {
      return NextResponse.json({ message: reservationError.message }, { status: 500 });
    }

    return NextResponse.json({ message: `Reservation created successfully. Code: ${confirmationCode}` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected reservation error.";
    return NextResponse.json({ message }, { status: 500 });
  }
}
