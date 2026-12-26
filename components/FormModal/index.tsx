"use client";

import { Form, Modal, Spin } from "antd";
import type { FormModalProps } from "./types";

export default function FormModal<T extends object>({
  open,
  title,
  name,
  form: externalForm,
  initialValues,
  width = 520,
  labelWidth = 84,
  layout = "horizontal",
  loading = false,
  loadError,
  confirmLoading = false,
  submitDisabled = false,
  onCancel,
  onFinish,
  children,
}: FormModalProps<T>) {
  const [form] = Form.useForm<T>(externalForm);
  const horizontal = layout === "horizontal";
  const canSubmit = open && !loading && !loadError && !confirmLoading && !submitDisabled;

  return (
    <Modal
      open={open}
      title={title}
      width={width}
      centered
      destroyOnHidden
      mask={{ closable: false }}
      keyboard={!confirmLoading}
      closable={!confirmLoading}
      cancelText="取消"
      okText="确定"
      cancelButtonProps={{ disabled: confirmLoading }}
      okButtonProps={{ disabled: !canSubmit }}
      confirmLoading={confirmLoading}
      onCancel={onCancel}
      onOk={() => { if (canSubmit) form.submit(); }}
      styles={{ body: { maxHeight: "70dvh", overflowY: "auto" } }}
    >
      {loadError || (loading ? (
        <div className="flex justify-center py-12" role="status"><Spin /></div>
      ) : (
        <Form<T>
          form={form}
          name={name}
          layout={layout}
          labelCol={horizontal ? { flex: `${labelWidth}px` } : undefined}
          wrapperCol={horizontal ? { flex: "1 1 0" } : undefined}
          clearOnDestroy
          preserve={false}
          disabled={confirmLoading}
          initialValues={initialValues}
          onFinish={values => { if (canSubmit) onFinish(values); }}
          className="pt-3"
        >
          {children}
        </Form>
      ))}
    </Modal>
  );
}
