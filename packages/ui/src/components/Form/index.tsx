import { Form as AntForm, FormProps } from 'antd';
import type { FormInstance } from 'antd';

export interface AfgFormProps extends FormProps {
  children: React.ReactNode;
}

export const Form: React.FC<AfgFormProps> & { useForm: () => [FormInstance] } = (props) => {
  return <AntForm layout="vertical" {...props} />;
};

Form.useForm = AntForm.useForm;

export { FormItem, FormList } from 'antd';