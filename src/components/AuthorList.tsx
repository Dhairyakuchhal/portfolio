export function AuthorList({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, i) => {
        const isSelf =
          author.toLowerCase().includes("kuchhal") ||
          author.startsWith("D Kuchhal");
        return (
          <span key={author}>
            {i > 0 && ", "}
            {isSelf ? <strong>{author}</strong> : author}
          </span>
        );
      })}
    </>
  );
}
