export interface Role {
  id: number;
  rolename: string;
  photo: string;
}

export interface RoleQuery {
  rolename: string;
  page: number;
  pageSize: number;
}

export interface RolePage {
  rows: Role[];
  total: number;
  page: number;
  pageSize: number;
}
