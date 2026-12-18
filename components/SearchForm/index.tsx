"use client";

import { useLayoutEffect, useState } from "react";
import { Button, Form } from "antd";
import type { SearchFormProps } from "./types";

export default function SearchForm<T extends object>({
  children,
  extraFields,
  initialValues,
  onSearch,
  onReset,
  loading,
}: SearchFormProps<T>) {
  const [expanded, setExpanded] = useState(false);
  const [form] = Form.useForm<T>();

  // Activity 恢复页面时，丢弃离开前未提交的草稿。
  useLayoutEffect(() => {
    if (form.isFieldsTouched()) form.resetFields();
  }, [form]);

  return (
    <Form<T>
      form={form}
      initialValues={initialValues}
      onFinish={onSearch}
      onReset={onReset}
      disabled={loading}
      layout="inline"
      style={{ rowGap: 12 }}
    >
      {children}
      {extraFields && (
        <div className={expanded ? "contents" : "hidden"}>{extraFields}</div>
      )}
      <div className="flex items-center gap-2">
        <Button type="primary" htmlType="submit" loading={loading}>查询</Button>
        <Button htmlType="reset">重置</Button>
        {extraFields && (
          <Button
            type="link"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "收起" : "展开"}
          </Button>
        )}
      </div>
    </Form>
  );
}
