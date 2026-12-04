export default function BeepingDot({ color = "green", size = "md" }) {
  const colorMap: any = {
    green: { ping: "bg-green-400", dot: "bg-green-500" },
    red: { ping: "bg-red-400", dot: "bg-red-500" },
    blue: { ping: "bg-sky-400", dot: "bg-sky-500" },
    amber: { ping: "bg-amber-400", dot: "bg-amber-500" },
  };

  const sizeMap: any = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4",
  };

  const selectedColor = colorMap[color] || colorMap.green;
  const selectedSize = sizeMap[size] || sizeMap.md;

  return (
    <span className={`relative self-start flex ${selectedSize}`}>
      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${selectedColor.ping}`} />
      <span className={`relative inline-flex rounded-full ${selectedSize} ${selectedColor.dot}`} />
    </span>
  );
}
