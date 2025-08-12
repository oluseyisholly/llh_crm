
export type Navigation2Type = {
  name: string;
  page: string;
};

export default function Navigation2(
  { navbar, isViewing, handler, className }: { navbar: Navigation2Type[]; isViewing: string, handler: (value: string) => void, className?: string},
) {
  const handleClick = (value: number) => {
    handler(navbar[value].page);
  };

  return (
    <div className={className}>
      {navbar.map((link, index) => {
        const isActive = isViewing === link.page;
        return (
          <div
            onClick={() => handleClick(index)}
            key={link.page}
            className={` ${
              isActive
                ? "border-b-2 border-Green_primary *:text-Green_primary"
                : ""
            }h-[40px]  flex justify-center `}
          >
            <p className="cursor-pointer text-[16px] font-semibold w-fit">
              {link.name}
            </p>
          </div>
        );
      })}
    </div>
  );
}
