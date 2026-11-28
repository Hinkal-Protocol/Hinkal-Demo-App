interface TabButtonProps {
  isActive: boolean;
  title: string;
  onClick: () => unknown;
  disabled?: boolean;
  disabledTooltip?: string;
}

export const TabButton = ({
  isActive,
  title,
  onClick,
  disabled,
  disabledTooltip,
}: TabButtonProps) => {
  if (disabled) {
    return (
      <div
        className="text-hinkal-gray-300 px-1 pb-1 opacity-60 cursor-not-allowed whitespace-nowrap"
        title={disabledTooltip}
      >
        <button
          type="button"
          disabled
          className="h-full flex justify-center bg-transparent border-none outline-none cursor-not-allowed whitespace-nowrap"
        >
          {title}
        </button>
      </div>
    );
  }
  return (
    <div
      className={`${
        isActive
          ? "text-white border-b-primary border-b-[2px] pb-1"
          : "cursor-pointer hover:border-b-[2px] border-b-[#5f4ecd7b] text-hinkal-white-300 pb-1"
      } hover:border-b-[2px] px-1 whitespace-nowrap`}
    >
      <button
        type="button"
        className="h-full flex justify-center bg-transparent border-none outline-none whitespace-nowrap"
        onClick={onClick}
      >
        {title}
      </button>
    </div>
  );
};
