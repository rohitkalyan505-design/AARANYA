import mongoose, { Schema, models } from "mongoose";

const ReservationSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Reservation =
  models.Reservation ||
  mongoose.model("Reservation", ReservationSchema);

export default Reservation;