import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";

export default function MinorProjectCards({
  name,
  description,
  techs,
  image,
  source,
}: {
  name: string;
  description: string;
  techs: any[];
  image: string;
  source?: string;
}) {
  return (
    <>
      <Card className="h-full overflow-hidden dark:bg-transparent">
        <CardContent className="p-0">
          <div>
            <Image
              src={`/images/${image}`}
              alt={`${name} screenshot`}
              width={1080}
              height={1920}
              className="aspect-[16/9] object-cover w-full h-full rounded-t-2xl object-center"
            />
          </div>
          <div className="flex flex-col p-5">
            <h3 className="text-lg averta-semibold leading-snug">{source ? <Link href={source} target="_blank" rel="noopener noreferrer" className="hover:text-accent-red">{name}<span className="sr-only"> — source on GitHub (opens in a new tab)</span></Link> : name}</h3>
            <div className="my-4 gap-2 flex flex-wrap items-center">
              {techs.map((tech, idx) => (
                <div
                  key={idx}
                  className="border p-2 rounded-lg text-xs font-semibold uppercase"
                >
                  {tech}
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
