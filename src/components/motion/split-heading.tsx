export function SplitHeading({
  text,
  className = "",
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag aria-label={text} className={className}>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="split-word" aria-hidden="true">
            <span style={{ animationDelay: `${index * 75}ms` }}>{word}</span>
          </span>
          {index < text.split(" ").length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
import { Fragment } from "react";
