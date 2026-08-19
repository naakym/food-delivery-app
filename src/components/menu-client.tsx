"use client";
import { useModal } from "@/app/context/modalContext";
import CarouselContainer from "./carousel-container";
import Link from "next/link";
import { Menu } from "@/types";
import MenuCard from "./menu-card";

interface MenuClientProps {
  restaurantId: string;
  menus: Menu[];
}

export default function MenuClient({ menus, restaurantId }: MenuClientProps) {
  const { openModal } = useModal();
  return (
    <CarouselContainer slideToShow={6}>
      {menus.map((menu) => (
        <Link href={`/restaurant/${restaurantId}`}>
          <MenuCard menu={menu} onClick={openModal} />
        </Link>
      ))}
    </CarouselContainer>
  );
}
