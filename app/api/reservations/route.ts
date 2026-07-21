import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from("reservations")
      .insert([
        {
          name: body.fullName,
          phone: body.phone,
          email: body.email,
          date: body.date,
          time: body.time,
          guests: body.guests,
        },
      ]);

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save reservation",
      },
      { status: 500 }
    );
  }
}