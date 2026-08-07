export function formatDate(value: string, style: "short" | "long" = "long") {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: style === "short" ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function memberPositionLabel(position: "MEMBER" | "KORUM" | "WAKORUM") {
  if (position === "KORUM") return "Korum";
  if (position === "WAKORUM") return "Wakorum";
  return "Anggota";
}

export function memberStatusLabel(status: "ACTIVE" | "ALUMNI" | "IN_MEMORIAM") {
  if (status === "ACTIVE") return "Aktif";
  if (status === "IN_MEMORIAM") return "In Memoriam";
  return "Alumni";
}
