import * as dbService from "../../DB/dbService.js";
import UserModel from "../../DB/Models/user.model.js";
import {
  asymmetricDecrypt,
  decrypt,
} from "../../Utils/Encryption/encryption.utils.js";
import { successResponse } from "../../Utils/successResponse.utils.js";

export const listAllUsers = async (req, res, next) => {
  let users = await dbService.find({
    model: UserModel,
  });

  users = users.map((user) => {
    return { ...user, phone: asymmetricDecrypt(user.phone) };
  });
  return successResponse({
    res,
    statusCode: 200,
    message: "User Fetched successfully",
    data: { users },
  });
};
