export interface Menu {
  id: number;
  name: string;
  code: string;
  type: MenuType;
  parentId?: number;
  path?: string;
  component?: string;
  icon?: string;
  sort: number;
  children?: Menu[];
}

export enum MenuType {
  DIRECTORY = 1,
  MENU = 2,
  BUTTON = 3,
}

export interface MenuTree {
  id: number;
  name: string;
  path?: string;
  icon?: string;
  children?: MenuTree[];
}

export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}