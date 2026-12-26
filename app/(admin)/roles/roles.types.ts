import type { PageParams } from "@/lib/http/types";

export interface Role {
  id: number;
  rolename: string;
  photo: string;
}

export interface RoleQuery extends PageParams {
  rolename?: string;
}

export type RoleOption = Pick<Role, "id" | "rolename">;
