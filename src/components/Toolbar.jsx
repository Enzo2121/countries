import { Input, Select, SelectItem, Button } from "@heroui/react";

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic']

export default function Toolbar({
  search, onSearch,
  region, onRegion,
  sort, onSort,
  showFavOnly, onToggleFavOnly,
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 py-6">
      <Input
        id="search-input"
        placeholder="Rechercher un pays…"
        value={search}
        onValueChange={onSearch}
        isClearable
        radius="none"
        classNames={{
          base: "max-w-xs",
          inputWrapper: "bg-white border-1 border-[#dedad4] group-data-[focus=true]:border-[#1e40af]",
        }}
      />

      <Select
        id="region-select"
        placeholder="Toutes les régions"
        selectedKeys={region ? [region] : []}
        onSelectionChange={(keys) => onRegion(Array.from(keys)[0] || "")}
        radius="none"
        className="max-w-[200px]"
        classNames={{
          trigger: "bg-white border-1 border-[#dedad4] group-data-[focus=true]:border-[#1e40af]",
        }}
      >
        {REGIONS.map(r => (
          <SelectItem key={r} value={r}>{r}</SelectItem>
        ))}
      </Select>

      <Select
        id="sort-select"
        labelPlacement="outside"
        selectedKeys={[sort]}
        onSelectionChange={(keys) => onSort(Array.from(keys)[0])}
        radius="none"
        className="max-w-[180px]"
        classNames={{
          trigger: "bg-white border-1 border-[#dedad4] group-data-[focus=true]:border-[#1e40af]",
        }}
      >
        <SelectItem key="name-asc" value="name-asc">A → Z</SelectItem>
        <SelectItem key="name-desc" value="name-desc">Z → A</SelectItem>
        <SelectItem key="pop-desc" value="pop-desc">Population ↓</SelectItem>
        <SelectItem key="pop-asc" value="pop-asc">Population ↑</SelectItem>
      </Select>

      <Button
        id="fav-only-btn"
        onPress={onToggleFavOnly}
        variant={showFavOnly ? "solid" : "bordered"}
        color={showFavOnly ? "primary" : "default"}
        radius="none"
        className={showFavOnly ? "" : "border-[#dedad4] text-[#6b6760] bg-white"}
      >
        Favoris uniquement
      </Button>
    </div>
  )
}
