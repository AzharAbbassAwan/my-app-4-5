import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <div>Hello from index</div>
      <Link href="/abc">Go to abc</Link>
    </div>
  );
}
