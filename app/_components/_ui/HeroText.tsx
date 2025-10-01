interface HeroTextProps {
  text: string;
  font: string;
}

export default function HeroText({ text, font }: HeroTextProps) {
  return (
    <p
      className={`${font} tracking-tighter text-accent-500 hero-text uppercase mask-b-from-70% font-extrabold`}
    >
      {text}
    </p>
  );
}
