"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import LetterForms from "@/components/forms/LetterForms";

export function LetterActions({ letter }: any) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center">
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 cursor-pointer ">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={(e) => {
                e.preventDefault();
                setOpen(true);
                setMenuOpen(false);
              }}
            >
              <FaRegEdit className="ml-2" />
              تعديل
            </DropdownMenuItem>

            <DropdownMenuItem className="text-red-500">
              <MdDeleteForever className="ml-2" />
              حذف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <LetterForms open={open} setOpen={setOpen} />
    </>
  );
}
