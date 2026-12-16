import type { ReactNode } from "react";

export interface SearchFormProps<T extends object> {
  children: ReactNode;
  extraFields?: ReactNode;
  initialValues?: Partial<T>;
  onSearch: (values: T) => void;
  onReset: () => void;
  loading?: boolean;
}
