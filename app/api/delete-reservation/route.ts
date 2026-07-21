import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";

export async function DELETE(req: Request) {
  const { id } = await req.json();

  const { error } = await supabase
    .from("reservations")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Reservation deleted successfully",
  });
}