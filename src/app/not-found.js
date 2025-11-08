import Link from "next/link";

const NotFound = () => {
  return (
    <div>
      <h1>Not found</h1>
      <Link href={"/"}>Go back to home</Link>
    </div>
  );
};

export default NotFound;
