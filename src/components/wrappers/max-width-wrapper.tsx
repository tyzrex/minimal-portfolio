export default function MaxWidthWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="w-[90%] max-w-[1440px] mx-auto">{children}</div>;
}
