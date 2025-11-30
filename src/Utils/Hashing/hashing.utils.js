import bcrypt from "bcrypt";

export const hash = async ({ plaintext = "", SaltRound = 12 } = {}) => {
  return await bcrypt.hash(plaintext, SaltRound);
};

export const compare = async ({ plaintext = "", hash = "" } = {}) => {
  return await bcrypt.compare(plaintext, hash);
};
