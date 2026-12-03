import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <Image
        src="/hwasunu-detail.jpg"
        alt="화수누 화덕 수제 누룽지 상세페이지"
        width={1561}
        height={31778}
        className="h-auto w-full max-w-[780px] self-start"
        loading="eager"
        unoptimized
      />
    </main>
  );
}
