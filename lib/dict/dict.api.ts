import { http } from "@/lib/http/client";
import type { ApiResponse } from "@/lib/http/types";
import type { DictOption } from "./dict.types";

export async function getDict(code: string, signal?: AbortSignal) {
  const { data } = await http.get<ApiResponse<DictOption[]>>(`/dicts/${encodeURIComponent(code)}`, { signal });
  if (data?.code !== 200 || !Array.isArray(data.data) || !data.data.length ||
      data.data.some(item => typeof item?.value !== "string" || typeof item.label !== "string")) {
    throw new Error("字典数据为空或格式异常");
  }
  return data.data;
}
