import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

interface StatusButtonProps extends ButtonProps {
  availability: string;
}

const buttonClasses = "rounded-full cursor-pointer";

export function Button({ children, className, ...rest }: ButtonProps) {
  return (
    <button {...rest} className={clsx(buttonClasses, className, "px-8 py-2.5")}>
      {children}
    </button>
  );
}

export function StatusButton({
  children,
  className,
  availability,
  ...rest
}: StatusButtonProps) {
  return (
    <button
      {...rest}
      className={clsx(buttonClasses, "flex gap-2 items-center", className)}
    >
      <div
        className={clsx("w-2 h-2 rounded-full", {
          "bg-greenaccent": availability == "available",
          "bg-tan": availability == "busy",
          "bg-redaccent": availability == "unavailable",
        })}
      ></div>
      {children}
    </button>
  );
}
