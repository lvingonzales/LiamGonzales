import clsx from "clsx";
import type { Project } from "../data";

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  type: string;
  description: string;
  projects: Project[];
}

export default function Carousel({
  title,
  id,
  description,
  className,
  projects,
  ...rest
}: CarouselProps) {
  return (
    <div
      id={id}
      {...rest}
      className={clsx(
        className,
        "flex flex-col py-8 gap-4 w-full scroll-mt-[110px]",
      )}
    >
      <div className="flex flex-col px-8 justify-center gap-1">
        <h5 className="text-base text-darkred">{title}</h5>
        <p className="text-2xl text-foreground">{description}</p>
      </div>
      <div className="flex gap-2 px-8 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-px-8">
        {projects.map((p) => (
          <Card key={p.title} project={p} />
        ))}
      </div>
    </div>
  );
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  project: Project;
}

function Card({ project, className, ...rest }: CardProps) {
  const { title, description, stack, externalLink, repoLink, filePath } =
    project;
  return (
    <div className="rounded-[4px] w-[300px] h-[400px] bg-linear-to-b/oklch from-foreground to-transparent px-[1px] py-[1.5px] shrink-0 snap-start snap-always">
      <div
        {...rest}
        className={clsx(
          className,
          "rounded-[4px] w-full h-full flex p-2.5 flex-col gap-2.5 bg-background",
        )}
      >
        <div>
          <p className="text-darkred text-xl">{title}</p>
        </div>
        <div className="h-full">
          <p>{description}</p>
        </div>
        <div className="flex gap-2.5 flex-wrap">
          {stack.map((s) => {
            return (
              <div
                key={s}
                className="flex items-center px-2 py-1 rounded-full bg-darkred text-background text-xs"
              >
                {s}
              </div>
            );
          })}
        </div>
        <div className="flex py-2 justify-end items-center gap-4">
          {externalLink && (
            <div>
              <a href={externalLink} className="cursor-pointer">
                <svg
                  className="w-8 h-8 fill-darkred"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#link-icon"></use>
                </svg>
              </a>
            </div>
          )}
          {repoLink && (
            <div>
              <a href={repoLink} className="cursor-pointer">
                <svg
                  className="w-8 h-8 fill-darkred"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
              </a>
            </div>
          )}
          {filePath && (
            <div>
              <a href={filePath} className="cursor-pointer">
                <svg
                  className="w-8 h-8 fill-darkred"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#download-icon"></use>
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
