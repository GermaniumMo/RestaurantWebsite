import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen">
      <Image
        src="/images/home/Home.png"
        alt="Savoria Restaurant Interior"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
    </section>
  )
}
