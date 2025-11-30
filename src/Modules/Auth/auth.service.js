import userModel from "../../DB/Models/user.model.js";
import { successResponse } from "../../Utils/successResponse.utils.js";
import * as dbService from "../../DB/dbService.js";
import {
  asymmetricEncrypt,
  encrypt,
} from "../../Utils/Encryption/encryption.utils.js";
import { hash } from "../../Utils/Hashing/hashing.utils.js";
import { compare } from "../../Utils/Hashing/hashing.utils.js";

export const signup = async (req, res, next) => {
  const { firstName, lastName, email, password, gender, phone } = req.body;

  const checkUser = await dbService.findOne({
    model: userModel,
    filter: { email },
  });

  if (checkUser) {
    return next(new Error("user Already Exist !", { cause: 409 }));
  }

  //const encryptedData = encrypt(phone);
  const encryptedData = asymmetricEncrypt(phone);
  const hashedPassword = await hash({ plaintext: password });

  const user = await dbService.create({
    model: userModel,
    data: [
      {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        gender,
        phone: encryptedData,
      },
    ],
  });

  return successResponse({
    res,
    statusCode: 201,
    message: "User created successfully",
    data: { user },
  });
};

// Login

export const login = async (req, res, next) => {
  const { email, password } = req.body;

  const checkUser = await dbService.findOne({
    model: userModel,
    filter: { email },
  });

  if (!checkUser) {
    return next(new Error("User Not Found !", { cause: 404 }));
  }

  if (!(await compare({ plaintext: password, hash: checkUser.password })))
    return next(new Error("Invalid Email or Password", { cause: 400 }));

  return successResponse({
    res,
    statusCode: 200,
    message: "User Loggedin successfully",
    data: { checkUser },
  });
};
