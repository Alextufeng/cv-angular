interface Responsibility {
  id: number;
  description: string;
}

export interface ResponsibilityColumn {
  title: string;
  subtitle: string;
  column: Responsibility[];
}
