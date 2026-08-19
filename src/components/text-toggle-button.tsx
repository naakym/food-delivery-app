"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";

export default function TextToggleButton() {
  const [isExpanded, setIsExpanded] = useState(false);
  const handleChage = () => {
    setIsExpanded((prev) => !prev);
  };
  return (
    <Button onClick={handleChage}>
      {isExpanded ? "表示を戻す" : "全て表示"}
    </Button>
  );
}
