import clsx from "clsx";

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  type: string;
  description: string;
}

export default function Carousel({
  title,
  type,
  description,
  className,
  ...rest
}: CarouselProps) {
  return (
    <div
      id={title}
      {...rest}
      className={clsx(className, "flex flex-col p-8 gap-4")}
    >
      <div className="flex flex-col justify-center gap-1">
        <h5 className="text-base text-darkred">{title}</h5>
        <p className="text-2xl text-foreground">{description}</p>
      </div>
    </div>
  );
}
