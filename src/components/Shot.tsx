type Props = {
  /** File in static/img/sistema: `name.webp`, and `m-name.webp` as seen on a phone. */
  name: string;
  alt: string;
};

/** A screenshot of the website. On a phone it shows the phone's, since the wide one cannot be read there. */
export default function Shot({ name, alt }: Props) {
  return (
    <picture className="shot">
      <source media="(max-width: 600px)" srcSet={`/img/sistema/m-${name}.webp`} width={620} height={1145} />
      <img src={`/img/sistema/${name}.webp`} alt={alt} width={1600} height={1000} loading="lazy" />
    </picture>
  );
}
