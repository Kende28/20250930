import type { JSX } from "react";

type Props = {
  children: string | JSX.Element | JSX.Element[] | (() => JSX.Element);
};

export function ChildrenComponent({ children }: Props) {
  return (
    <>
      {/* {children} */}
      <h2>Bármilyen tartalom...</h2>
      {children}
    </>
  );
}
