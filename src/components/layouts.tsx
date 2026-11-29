import { StatusButton } from "./buttons";

export function Header() {
  return (
    <div className="flex items-center justify-between p-8">
      <button>
        <svg
          className="w-8 h-8 fill-darkred"
          role="presentation"
          aria-hidden="true"
        >
          <use href="/icons.svg#menu-icon"></use>
        </svg>
      </button>

      <StatusButton
        availability="available"
        className="bg-darkred text-background p-2.5"
      >
        Open To Work
      </StatusButton>
    </div>
  );
}

export function Footer() {
  return <div>Liam Gonzales</div>;
}
