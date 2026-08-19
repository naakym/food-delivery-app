import { Cart, CartItem } from "@/types";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  clearCartAction,
  updateCartItemAction,
} from "@/app/(private)/actions/cartActions";
import { KeyedMutator } from "swr";
import { calculateItemTotal, calculateSubtotal } from "@/lib/cart/utils";

interface CartSheetProps {
  cart: Cart | null;
  count: number;
  isOpen: boolean;
  closeCart: () => void;
  openCart: () => void;
  mutateCart: KeyedMutator<Cart[]>;
}

export default function CartSheet({
  cart,
  count,
  isOpen,
  closeCart,
  openCart,
  mutateCart,
}: CartSheetProps) {
  console.log("cart", cart);

  // const calculateItemTotal = (item: CartItem) =>
  //   item.quantity * item.menus.price;

  // const calculateSubtotal = (cartItem: CartItem[]) =>
  //   cartItem.reduce((sum, item) => sum + calculateItemTotal(item), 0);

  const handleUpdateCartItem = async (value: string, cartItemId: number) => {
    if (!cart) return;
    console.log("value", value);
    console.log("cartItemId", cartItemId);

    const quantity = Number(value);

    try {
      await updateCartItemAction(quantity, cartItemId, cart.id);
      const copyCart = { ...cart };
      if (quantity === 0) {
        //削除処理
        if (cart.cart_items.length === 1) {
          closeCart();
          //カート自体を削除
          setTimeout(
            () =>
              mutateCart(
                (prevCarts) => prevCarts?.filter((c) => c.id !== cart.id),
                false
              ),
            200
          );
          return;
        }
        //カート内のアイテムを削除
        copyCart.cart_items = copyCart.cart_items.filter(
          (cartItem) => cartItem.id !== cartItemId
        );
        mutateCart(
          (prevCarts) =>
            prevCarts?.map((cart) =>
              cart.id === copyCart.id ? copyCart : cart
            ),
          false
        );
        return;
      }

      //数量更新
      copyCart.cart_items = copyCart.cart_items.map((item) =>
        item.id === cartItemId ? { ...item, quantity: quantity } : item
      );

      mutateCart(
        (prevCarts) =>
          prevCarts?.map((cart) => (cart.id === copyCart.id ? copyCart : cart)),
        false
      );
    } catch (error) {
      console.error(error);
      alert("エラーが発生しました");
    }
  };

  const handleClearCart = async () => {
    if (!cart) return;
    try {
      await clearCartAction(cart.id);
      closeCart();
      setTimeout(
        () =>
          mutateCart(
            (prevCarts) => prevCarts?.filter((c) => c.id !== cart.id),
            false
          ),
        200
      );
    } catch (error) {
      console.error(error);
      alert("エラーが発生しました");
    }
  };

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => (open ? openCart() : closeCart())}
    >
      <SheetTrigger className="relative cursor-pointer">
        <ShoppingCart />
        <span className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-green-700 rounded-full size-4 text-xs text-primary-foreground flex items-center justify-center">
          {count}
        </span>
      </SheetTrigger>

      <SheetContent className="p-6">
        <SheetHeader className="sr-only">
          <SheetTitle>カート</SheetTitle>
          <SheetDescription>
            カート内の商品を確認・編集できます。購入手続きに進むには「お会計に進む」へ。
          </SheetDescription>
        </SheetHeader>

        {cart ? (
          <>
            <div className="flex justify-between items-center">
              <SheetClose asChild>
                <Link
                  className="font-bold text-2xl"
                  href={`/restaurant/${cart.restaurant_id}`}
                >
                  {cart.restaurantName}
                </Link>
              </SheetClose>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size={"icon"}
                      onClick={handleClearCart}
                    >
                      <Trash2 color="red" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>ゴミ箱を空にする</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {/* メニューエリア */}
            <ul className="flex-1 overflow-y-auto">
              {cart.cart_items.map((item) => (
                <li key={item.id} className="border-b py-5">
                  <div className="flex items-center justify-between">
                    <p>{item.menus.name}</p>
                    <div className="relative w-[72px] h-[72px]">
                      <Image
                        src={item.menus.photoUrl}
                        alt={item.menus.name}
                        fill
                        sizes="72px"
                        className="object-cover rounded"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <label htmlFor={`quantity-${item.id}`} className="sr-only">
                      数量
                    </label>
                    <select
                      id={`quantity-${item.id}`}
                      name="quantity"
                      value={item.quantity}
                      onChange={(e) =>
                        handleUpdateCartItem(e.target.value, item.id)
                      }
                      className="border rounded-full pr-8 pl-4 bg-muted h-9"
                    >
                      <option value="0">削除する</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                    </select>
                    <p>￥{calculateItemTotal(item).toLocaleString()}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center font-bold text-lg">
              <div>小計</div>
              <div>{calculateSubtotal(cart.cart_items).toLocaleString()}</div>
            </div>
            <SheetClose asChild>
              <Button asChild>
                <Link href={`/restaurant/${cart.restaurant_id}/checkout`}>
                  お会計に進む
                </Link>
              </Button>
            </SheetClose>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <Image
              src={"/images/trolley.png"}
              width={192}
              height={192}
              alt="カート"
            />
            <h2 className="text-xl font-bold">商品をカートに追加しよう</h2>
            <SheetClose asChild>
              <Button className="rounded-full">お買い物を開始する</Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
