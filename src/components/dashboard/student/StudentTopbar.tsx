type StudentTopbarProps = {
  title: string
  description: string
}

export function StudentTopbar({ title, description }: StudentTopbarProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="h-8 w-1 rounded-full bg-gradient-to-b from-[#faf7fd] to-[#ede0f8]" />
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
          {title}
        </h1>
      </div>
      <p className="ml-4 mt-1.5 max-w-2xl text-sm text-slate-500">{description}</p>
    </div>
  )
}
