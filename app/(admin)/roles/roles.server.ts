import "server-only";

export interface Role {
  id: number;
  rolename: string;
  photo: string;
}

const mockRoles: Role[] = [
  "超级管理员", "系统管理员", "运营人员", "普通用户",
  "内容管理员", "审核人员", "客服人员", "财务人员",
  "数据分析师", "项目经理", "审计人员", "访客",
].map((rolename, index) => ({ id: index + 1, rolename, photo: "" }));

export async function getRoleList(query: {
  rolename: string;
  page: number;
  pageSize: number;
}) {
  const { rolename, pageSize } = query;
  const matches = mockRoles.filter((role) => role.rolename.includes(rolename));
  const lastPage = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(query.page, lastPage);
  const offset = (page - 1) * pageSize;

  return {
    rows: matches.slice(offset, offset + pageSize),
    total: matches.length,
    page,
    pageSize,
  };
}
