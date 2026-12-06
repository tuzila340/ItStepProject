export type AuthMode = "login" | "register";

export type Credentials = {
  email: string;
  password: string;
};

export type RegistrationData = Credentials & {
  confirmPassword: string;
};
