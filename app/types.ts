import type { Service as ServiceData, GalleryImage as GalleryImageData } from "../config/salon"

export type Service = ServiceData
export type TeamMember = {
  id: string
  name: string
  role: string
  instagram: string
}
export type GalleryImage = GalleryImageData

export type ServicesByCategory = Record<string, Service[]>