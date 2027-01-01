// Keeps every page free of repeated photos.
//
// Several files in /public/images are near-identical copies of another photo
// (e.g. students-classroom-fun.webp and students-classroom-fun-2.webp), so they
// are treated as the same picture.

/** Distinct school photos, roughly from most to least versatile. */
export const PHOTO_POOL = [
  '/images/students-large-group-photo.webp',
  '/images/students-montessori-classroom.webp',
  '/images/students-cultural-day.webp',
  '/images/students-classroom-fun.webp',
  '/images/students-classroom-primary.webp',
  '/images/students-uniform-outdoor-group.webp',
  '/images/students-smiling-closeup.webp',
  '/images/students-teacher-outdoor.webp',
  '/images/students-group-celebration.webp',
  '/images/students-outdoor-play-1.webp',
  '/images/students-outdoor-play-2.webp',
  '/images/students-playground-trampoline.webp',
  '/images/students-uniform-badges.webp',
  '/images/teacher-student-mentorship.webp',
  '/images/students-bench-outdoor.webp',
  '/images/students-field-trip-bench.webp',
  '/images/student-field-trip-bench-2.webp',
  '/images/student-field-trip-tree.webp',
  '/images/student-uniform-portrait.webp',
  '/images/students-preschool-standing.webp',
  '/images/students-preschool-twins.webp',
  '/images/students-preschool-cubbies.webp',
  '/images/students-preschool-lunch-closeup.webp',
  '/images/students-preschool-lunch-group.webp',
  '/images/students-school-building-front.webp',
  '/images/school-building.webp',
  '/images/students-group-pavilion.webp',
]

/**
 * Same key for a photo and its near-identical "-2" copy, wherever it is hosted.
 * The extension is ignored, so an older saved ".jpeg" path matches its ".webp".
 */
export function photoKey(src: string) {
  const file = src.split('?')[0].split('/').pop() || src
  return file.toLowerCase().replace(/\.[a-z]+$/, '').replace(/-2$/, '')
}

export class PhotoPicker {
  private used = new Set<string>()

  has(src: string) {
    return this.used.has(photoKey(src))
  }

  /** Marks a photo as used. Returns false when it was already on the page. */
  claim(src: string) {
    const key = photoKey(src)
    if (this.used.has(key)) return false
    this.used.add(key)
    return true
  }

  /** Keeps the items whose photo is not on the page yet, and claims them. */
  unique<T>(items: T[], getSrc: (item: T) => string) {
    return items.filter((item) => this.claim(getSrc(item)))
  }

  /** First unused photo from the preferred list, then from the pool. */
  pick(preferred: string[] = []) {
    const choice = [...preferred, ...PHOTO_POOL].find((src) => !this.has(src)) ?? preferred[0] ?? PHOTO_POOL[0]
    this.claim(choice)
    return choice
  }

  pickMany(preferred: string[], count: number) {
    return Array.from({ length: count }, () => this.pick(preferred))
  }
}
