import mongoose from "mongoose";

export const genderEnum = {
  MALE: "MALE",
  FEMALE: "FEMALE",
};

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minLength: [2, "First Name must be at least 2 characters long"],
      maxLength: [20, "First Name must be at most 20 characters long"],
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minLength: [2, "First Name must be at least 2 characters long"],
      maxLength: [20, "First Name must be at most 20 characters long"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: {
        values: Object.values(genderEnum),
        message: "[Value] is not a valid gender",
      },
      default: genderEnum.MALE,
    },
    phone: String,
    confirmEmail: Date,
  },
  { timestamps: true }
);
const userModel = mongoose.models.User || mongoose.model("user", userSchema);
export default userModel;
