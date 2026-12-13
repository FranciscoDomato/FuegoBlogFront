type PageHeadingProps = {
  children: React.ReactNode
}

export function PageHeading({ children }: PageHeadingProps) {
  return (
    <div className="border-y border-border py-14 text-center">
      <h1 className="text-4xl font-bold text-balance">{children}</h1>
    </div>
  )
}
