import type { Credentials, RegistrationData } from "./types";


const delay = (milliseconds: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

export async function mockRegister(_data: RegistrationData): Promise<void> {
  await delay(800);
}

export async function mockLogin(_data: Credentials): Promise<void> {
  await delay(800);
}
