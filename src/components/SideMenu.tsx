import React, { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

export type SideMenuItem = {
  id: string;
  title: string;
  label?: string;
  children?: SideMenuItem[];
};

type Props = {
  items: SideMenuItem[];
  title?: string;
};

const ACTIVE_OFFSET = 120;

const flattenIds = (items: SideMenuItem[]): string[] =>
  items.flatMap((item) => [item.id, ...flattenIds(item.children || [])]);

export default function SideMenu({ items, title = "On this page" }: Props) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const ids = flattenIds(items);
    const updateActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = ids.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= ACTIVE_OFFSET
      );
      setActiveId(atBottom ? ids[ids.length - 1] : passed[passed.length - 1] ?? ids[0]);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [items]);

  const jumpTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    flushSync(() => setOpen(false));
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderList = (list: SideMenuItem[], className: string) => (
    <ul className={className}>
      {list.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`side-menu-link${activeId === item.id ? " active" : ""}`}
            aria-current={activeId === item.id ? "location" : undefined}
            onClick={(event) => jumpTo(event, item.id)}
          >
            {item.label || item.title}
          </a>
          {item.children && renderList(item.children, "side-menu-sublist")}
        </li>
      ))}
    </ul>
  );

  return (
    <nav className="side-menu" aria-label={title}>
      <button
        type="button"
        className="side-menu-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        {title}
      </button>
      <p className="side-menu-title">{title}</p>
      {renderList(items, `side-menu-list${open ? " open" : ""}`)}
    </nav>
  );
}
