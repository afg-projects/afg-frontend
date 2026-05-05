import { Table as AntTable, TableProps } from 'antd';
import { PageResponse } from '@afg/types';
import type { ColumnsType } from 'antd/es/table';

export interface AfgTableProps<T> extends Omit<TableProps<T>, 'dataSource' | 'pagination'> {
  data?: PageResponse<T>;
  loading?: boolean;
  columns: ColumnsType<T>;
  onPageChange?: (page: number, size: number) => void;
}

export function Table<T extends Record<string, unknown>>({
  data,
  loading,
  columns,
  onPageChange,
  ...rest
}: AfgTableProps<T>) {
  return (
    <AntTable<T>
      columns={columns}
      dataSource={data?.content}
      loading={loading}
      rowKey="id"
      pagination={{
        current: (data?.number ?? 0) + 1,
        pageSize: data?.size,
        total: data?.totalElements,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total) => `共 ${total} 条`,
        onChange: onPageChange,
      }}
      {...rest}
    />
  );
}