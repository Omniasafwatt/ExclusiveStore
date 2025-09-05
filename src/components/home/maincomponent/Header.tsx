
export default function Header({name}:any) {
  return (
    <div className="flex flex-row gap-3">
        <span className="w-[20px] h-[40px] rounded-sm bg-red-500" ></span>
        <div className="text-red-500 font-semibold text-base my-auto">{name}</div>
    </div>
  )
}
