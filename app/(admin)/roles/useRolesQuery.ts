import { useQuery } from "@tanstack/react-query";
import { http } from "@/lib/http/client";
import type { RolePage, RoleQuery } from "./roles.types";

export function useRolesQuery(params: RoleQuery) {
  return useQuery({
    queryKey: ["roles", params],
    queryFn: async ({ signal }) => {
      const response = await http.get<RolePage>("/roles", { params, signal });
      return response.data;
    },
  });
}
