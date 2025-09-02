export const fmtMMK = (n: number) => `${n.toLocaleString()} MMK`;
export const fmtDate = (d: string | Date) => new Date(d).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric' });

export const fmtTime = (d: string | Date) => new Date(d).toLocaleTimeString("en-US",{ hour: '2-digit', minute: '2-digit' });