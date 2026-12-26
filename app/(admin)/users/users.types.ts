import type { PageParams } from "@/lib/http/types";
import type { RoleOption } from "../roles/roles.types";

export interface UserRow {
  id: number;
  username: string;
  roles: RoleOption[];
  gender: number | null;
  photo: string | null;
  address: string | null;
}

export interface UserQuery extends PageParams {
  username?: string;
  gender?: string;
  roleIds?: string;
}

export type UserFilters = {
  username?: string;
  gender?: string;
  roleIds?: number[];
};

export type UserFormState = { mode: "create" } | { mode: "edit"; userId: number };

export interface SaveUser {
  username: string;
  roleIds: number[];
  gender: number;
  photo: string;
  address: string;
}

export interface UserDetail extends Omit<SaveUser, "gender"> {
  id: number;
  gender: number | null;
}
