export type CategoryId = 'whites' | 'lights' | 'darks' | 'delicates' | 'heavy-duty'

export interface Category {
  id: CategoryId
  label: string
  description: string
  toneClass: string
}

export interface LaundryItem {
  id: string
  name: string
  category: CategoryId
}

export const CATEGORIES: Category[] = [
  {
    id: 'whites',
    label: 'Whites',
    description: 'Bright linens and crisp basics',
    toneClass: 'tone-whites',
  },
  {
    id: 'lights',
    label: 'Lights',
    description: 'Everyday neutrals and pale layers',
    toneClass: 'tone-lights',
  },
  {
    id: 'darks',
    label: 'Darks',
    description: 'Deep colors that like a gentler cycle',
    toneClass: 'tone-darks',
  },
  {
    id: 'delicates',
    label: 'Delicates',
    description: 'Soft fabrics and careful care',
    toneClass: 'tone-delicates',
  },
  {
    id: 'heavy-duty',
    label: 'Heavy Duty',
    description: 'Towels, denim, and stubborn loads',
    toneClass: 'tone-heavy-duty',
  },
]

export const READY_THRESHOLD = 3

export function uid(): string {
  return crypto.randomUUID()
}
