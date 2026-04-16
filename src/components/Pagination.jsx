import { Pagination as HeroPagination } from "@heroui/react";

export default function Pagination({ page, total, perPage, onChange }) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  return (
    <div className="flex justify-center py-10">
      <HeroPagination
        total={totalPages}
        initialPage={1}
        page={page}
        onChange={onChange}
        radius="none"
        showControls
        variant="bordered"
        classNames={{
          wrapper: "gap-1",
          item: "bg-white border-[#dedad4] text-[#6b6760] font-normal hover:border-[#1e40af] hover:text-[#1e40af] min-w-[32px] h-8",
          cursor: "bg-[#1e40af] text-white font-medium border-[#1e40af]",
          next: "bg-white border-[#dedad4] min-w-[32px] h-8",
          prev: "bg-white border-[#dedad4] min-w-[32px] h-8",
        }}
      />
    </div>
  )
}
