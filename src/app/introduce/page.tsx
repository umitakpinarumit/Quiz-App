"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Dropdown from "@/components/Dropdown";
import styles from "./page.module.css";
import Link from "next/link";

export default function IntroducePage() {
  const difficulties = ["easy", "medium", "hard"];
  const categories = ["Matematik", "Fizik", "Kimya", "Biyoloji", "Tarih", "Coğrafya", "Edebiyat", "Sosyal Bilimler", "Din", "Dini Bilimler"];
  const [difficulty, setDifficulty] = useState<string>("easy");
  const [category, setCategory] = useState<string>("Matematik");

  // sessionStorage'dan son seçimi yükle ve değiştikçe yaz
  useEffect(() => {
    const stored = sessionStorage.getItem("difficulty");
    const storedCategory = sessionStorage.getItem("category");
    if (stored && difficulties.includes(stored)) {
      setDifficulty(stored);
    }
    if (storedCategory && categories.includes(storedCategory)) {
      setCategory(storedCategory);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sessionStorage.setItem("difficulty", difficulty);
    sessionStorage.setItem("category", category);
  }, [difficulty]);

  return (
    <div className={styles.introduce}>
      <div className={styles.introduceContainer}>
        <Image src="/images/introduce.png" alt="introduce" width={320} height={180} />
        <Dropdown
          label="Zorluk"
          difficulties={difficulties}
          defaultValue={difficulty}
          onChange={setDifficulty}
        />
        <Dropdown
          label="Kategori"
          difficulties={categories}
          defaultValue={category}
          onChange={setCategory}
        />
        
        <Link
          href={{ pathname: "/quiz", query: { difficulty , category } }}
          className="mt-2 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Quiz'e Başla
        </Link>
      </div>
    </div>
  );
}


