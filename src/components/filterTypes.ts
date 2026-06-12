export interface SortOption {
  value: string;
  label: string;
}

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface PriceRange {
  min: number;
  max: number;
}
