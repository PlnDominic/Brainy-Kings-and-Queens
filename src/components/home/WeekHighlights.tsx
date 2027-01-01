import Image from 'next/image'
import AnimateOnView from '@/components/AnimateOnView'
import { Eyebrow } from './decor'

// All portrait 3:4, so the grid shows them without cropping anyone out.
const PHOTOS = [
  { src: '/images/week-medal-winners-gate.webp', alt: 'Eight pupils in uniform showing their medals at the school gate' },
  { src: '/images/week-staff-and-medalists.webp', alt: 'Two staff members in Brainy Kings and Queens Week shirts with four medal winners' },
  { src: '/images/week-medal-winners-group.webp', alt: 'A large group of pupils with medals beside the Brainy Kings and Queens Week poster' },
  { src: '/images/week-two-students-medal.webp', alt: 'Two pupils smiling, one wearing a silver medal' },
  { src: '/images/week-gold-medalist.webp', alt: 'A pupil smiling with a gold medal' },
  { src: '/images/event-guest-red-carpet.webp', alt: 'A woman smiling on a red carpet at a school event' },
]

export default function WeekHighlights() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <AnimateOnView className="mb-12">
          <Eyebrow>Highlights</Eyebrow>
          <h2 className="max-w-xl text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2A0C0C] sm:text-[44px]">
            Brainy Kings &amp; Queens Week
          </h2>
        </AnimateOnView>

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {PHOTOS.map((photo) => (
            <li key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-[#EFE3DA]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 400px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
