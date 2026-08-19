// ホームページにメニューを表示する場合の実装🤩
"use client";
import { Menu } from "@/types";
import GoogleLogo from "./google-logo";
import MenuCard from "./menu-card";
import Link from "next/link";
import { useModal } from "@/app/context/modalContext";

interface MenuListProps {
  menus: Menu[];
  restaurantId: string;
}

export default function MenuList({ menus, restaurantId }: MenuListProps) {
  const { openModal } = useModal();
  return (
    <>
      <ul className="grid grid-cols-6 gap-4">
        {menus.map((menu) => (
          <Link key={menu.id} href={`/restaurant/${restaurantId}`}>
            <MenuCard menu={menu} onClick={openModal} />
          </Link>
        ))}
      </ul>
      <GoogleLogo />
    </>
  );
}

// ホームページにメニューを表示しない場合の実装😋
// import { Menu } from "@/types";
// import GoogleLogo from "./google-logo";
// import MenuCard from "./menu-card";

// interface MenuListProps {
//   menus: Menu[];
// }

// export default function MenuList({ menus }: MenuListProps) {
//   return (
//     <>
//       <ul className="grid grid-cols-6 gap-4">
//         {menus.map((menu) => (
//           <MenuCard menu={menu} key={menu.id} />
//         ))}
//       </ul>
//       <GoogleLogo />
//     </>
//   );
// }
