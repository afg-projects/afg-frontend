import { Modal as AntModal, ModalProps } from 'antd';

export interface AfgModalProps extends ModalProps {
  children?: React.ReactNode;
}

export function Modal({ children, ...rest }: AfgModalProps) {
  return <AntModal {...rest}>{children}</AntModal>;
}