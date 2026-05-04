import Image from 'next/image';

type HeroPhotoProps = {
  label?: string;
};

export function HeroPhoto({ label = 'En direct · La Réunion' }: HeroPhotoProps) {
  return (
    <div className="hero-photo">
      <Image
        src="/bg-img.jpg"
        alt=""
        fill
        priority
        sizes="(max-width: 900px) 100vw, 50vw"
        style={{ objectFit: 'cover' }}
      />
      <div className="photo-tag">
        <span className="pulse" />
        <span>{label}</span>
      </div>
    </div>
  );
}
