import { MenuItem as MenuItemType } from "@/data/menu";

interface MenuItemProps {
    item: MenuItemType;
    showBorder?: boolean;
}

export default function MenuItem({ item, showBorder = true }: MenuItemProps) {
    return (
        <div
            className={`flex items-start justify-between gap-4 py-4 ${showBorder ? "border-b border-primary/10" : ""
                }`}
        >
            <div className="flex-1">
                <h4 className="font-[family-name:var(--font-sans)] text-[15px] font-bold tracking-tight">
                    {item.name}
                </h4>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "rgb(111, 111, 111)" }}>
                    {item.description}
                </p>
            </div>
            <span className="shrink-0 font-[family-name:var(--font-sans)] text-[15px] font-bold tracking-tight">
                {item.price}
            </span>
        </div>
    );
}
