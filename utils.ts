export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function logMessage(str:string): void {
    console.log(str);
}
