import type { FormInstance } from "antd";
import type { ReactNode } from "react";

export interface FormModalProps<T extends object> {
  open: boolean;
  title: ReactNode;
  name?: string;
  form?: FormInstance<T>;
  initialValues?: Partial<T>;
  width?: number | string;
  labelWidth?: number;
  layout?: "horizontal" | "vertical";
  loading?: boolean;
  loadError?: ReactNode;
  confirmLoading?: boolean;
  submitDisabled?: boolean;
  onCancel: () => void;
  onFinish: (values: T) => void;
  children: ReactNode;
}
