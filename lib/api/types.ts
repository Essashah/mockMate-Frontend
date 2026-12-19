import type { components } from "./schema";

type Schemas = components["schemas"];

export type Profile = Schemas["Profile"];
export type UpdateProfile = Schemas["UpdateProfile"];
export type UserRole = Profile["role"];
export type Subject = Schemas["Subject"];
export type Topic = Schemas["Topic"];
export type SyllabusPoint = Schemas["SyllabusPoint"];
