import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { utils, writeFile } from 'xlsx';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const exportExcel = (fileName: string, records: any[]) => {
  const fileExtension = '.xlsx';
  const ws = utils.json_to_sheet(records);
  const wb = utils.book_new();
  utils.book_append_sheet(wb, ws, fileName);
  writeFile(wb, fileName + fileExtension);
}