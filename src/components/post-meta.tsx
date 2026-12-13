type PostMetaProps = {
  author: string;
  date: string;
};

export function PostMeta({ author, date }: PostMetaProps) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
      <span>by {author}</span>
      <time dateTime={date}>{date}</time>
    </p>
  );
}
